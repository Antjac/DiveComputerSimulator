// Experimental: replay of a dive from a Subsurface file (.ssrf). The file is read in the browser and
// kept in memory only. The dive becomes an imposed profile (engine/script.ts) played by the replay.
import { AIR, type Gas } from '../engine/buhlmann';
import type { ScriptedDive, Series } from '../engine/script';
import { MAX_DECO_GASES } from '../engine/session';
import { lang, t } from '../i18n';
import { depthLabel } from '../units';
import { startImportedReplay, stopReplay } from './replay';
import { app, computers } from './state';

/** Earlier dives ending less than this (s) before the one chosen are simulated first. */
const HISTORY_GAP = 48 * 3600;
/** Surface time before the first dive simulated (s). */
const LEAD = 60;
/** Speed used to bring the diver up when the samples stop under water (m/s). */
const LAST_ASCENT = 9 / 60;

interface FileDive {
  /** Start (s since 1970, the file's local time). */
  start: number;
  computer: string;
  /** Dive site and country, when the file gives them. */
  site: string;
  country: string;
  maxDepth: number;
  /** Times relative to the start of the dive. */
  dive: ScriptedDive;
}

let dives: FileDive[] = [];
/** A file has been read: an empty list then means that it held no readable dive. */
let read = false;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** "12.3 m", "32.0%", "200.0 bar" → the number. */
const val = (el: Element | undefined, name: string, d = NaN): number => {
  const v = parseFloat(el?.getAttribute(name) ?? '');
  return Number.isFinite(v) ? v : d;
};

/** "83:20 min" → seconds. */
const seconds = (s: string | null): number => {
  const m = /^(\d+):(\d\d)/.exec(s ?? '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
};

/** Subsurface's taxonomy category of the country (<geo cat='2'>). */
const GEO_COUNTRY = '2';

function readDive(el: Element, sites: ReadonlyMap<string, Element>): FileDive | null {
  const start = Date.parse(`${el.getAttribute('date')}T${el.getAttribute('time')}Z`) / 1000;
  const dc = el.querySelector('divecomputer');
  if (!dc || !Number.isFinite(start)) return null;
  const depth: Series = [[0, 0]];
  const pressure: Series = [];
  const temperature: Series = [];
  for (const s of dc.querySelectorAll('sample')) {
    const at = seconds(s.getAttribute('time'));
    if (!(at > depth[depth.length - 1][0])) continue;
    depth.push([at, Math.min(200, Math.max(0, val(s, 'depth', depth[depth.length - 1][1])))]);
    const p = val(s, 'pressure0', val(s, 'pressure'));
    if (p > 0) pressure.push([at, p]);
    const c = val(s, 'temp');
    if (Number.isFinite(c)) temperature.push([at, c]);
  }
  if (depth.length < 3) return null;
  const [tEnd, dEnd] = depth[depth.length - 1];
  if (dEnd > 0) depth.push([tEnd + dEnd / LAST_ASCENT, 0]);

  // Only the cylinders breathed: the first one and those switched to.
  const cylinders = [...el.querySelectorAll(':scope > cylinder')];
  const changes: Series = [...dc.querySelectorAll('event[name="gaschange"]')]
    .map((e): [number, number] => [seconds(e.getAttribute('time')) || 0, val(e, 'cylinder', 0)])
    .sort((a, b) => a[0] - b[0]);
  const main = changes[0]?.[1] ?? 0;
  const used = [main, ...new Set(changes.map((c) => c[1]).filter((i) => i !== main))].slice(0, 1 + MAX_DECO_GASES);
  const gases: Gas[] = used.map((i) => {
    const o2 = val(cylinders[i], 'o2', AIR.o2 * 100) / 100;
    return { o2: Math.min(1, Math.max(0.05, o2)), he: Math.min(0.9, Math.max(0, val(cylinders[i], 'he', 0) / 100)) };
  });
  const switches: Series = changes.map(([at, i]) => [at, Math.max(0, used.indexOf(i))]);
  const tank = { volume: val(cylinders[main], 'size', 12) || 12, fill: pressure[0]?.[1] ?? (val(cylinders[main], 'start', 200) || 200) };
  const site = sites.get(el.getAttribute('divesiteid')?.trim() ?? '');
  return {
    start,
    site: site?.getAttribute('name') ?? '',
    country: site?.querySelector(`geo[cat="${GEO_COUNTRY}"]`)?.getAttribute('value') ?? '',
    computer: dc.getAttribute('model') ?? '',
    maxDepth: Math.max(...depth.map((p) => p[1])),
    dive: { depth, gases, tank, switches, pressure, temperature },
  };
}

function parse(xml: string): FileDive[] {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const sites = new Map([...doc.querySelectorAll('divesites > site')].map((s) => [s.getAttribute('uuid')?.trim() ?? '', s]));
  return [...doc.querySelectorAll('dive')]
    .map((d) => readDive(d, sites))
    .filter((d): d is FileDive => !!d)
    .sort((a, b) => a.start - b.start);
}

/** Dive `i` after the ones close before it, on the session clock. */
function chain(i: number): ScriptedDive[] {
  const end = (d: FileDive) => d.start + d.dive.depth[d.dive.depth.length - 1][0];
  let first = i;
  while (first > 0 && dives[i].start - end(dives[first - 1]) < HISTORY_GAP) first--;
  return dives.slice(first, i + 1).map((d) => {
    const at = (s: Series): Series => s.map(([time, v]) => [time + d.start - dives[first].start + LEAD, v]);
    return { ...d.dive, depth: at(d.dive.depth), switches: at(d.dive.switches), pressure: at(d.dive.pressure), temperature: at(d.dive.temperature) };
  });
}

const dateText = (d: FileDive) => new Date(d.start * 1000).toLocaleString(lang() === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'short', timeStyle: 'short', timeZone: 'UTC' });

function pickFile(): void {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.ssrf,.xml';
  input.addEventListener('change', async () => {
    const file = input.files?.[0];
    if (!file) return;
    dives = parse(await file.text());
    read = true;
    showList();
  });
  input.click();
}

/**
 * Replays dive `i` on the computer that recorded it when that exact model is simulated (a close model
 * is never substituted: it would pass for the diver's own).
 */
function play(i: number): void {
  const model = dives[i].computer;
  const own = computers.find((c) => c.name.toLowerCase() === model.trim().toLowerCase());
  const about = own ? t('ssOwn') : /^manually/i.test(model) || !model ? '' : t('ssNoModel').replace('{m}', () => esc(model));
  if (app.replaying) stopReplay(false); // from one dive to another
  const rec = { number: i + 1, title: dateText(dives[i]), note: `${t('ssNote')} ${about}`.trim(), another: openSubsurface };
  const wait = document.createElement('dialog');
  wait.className = 'modal';
  wait.innerHTML = `<p>${t('ssWait')}</p>`;
  document.body.append(wait);
  wait.showModal();
  // The simulation of the earlier dives blocks the page: let the message be drawn first.
  setTimeout(() => {
    wait.close();
    wait.remove();
    startImportedReplay(chain(i), rec, own);
  }, 50);
}

function showList(): void {
  const dlg = document.createElement('dialog');
  dlg.className = 'modal ss-list';
  const rows = dives
    .map((d, i) => `<tr><td><button type="button" class="btn small" data-ss="${i}">▶</button></td><td class="num">${esc(dateText(d))}</td><td>${esc(d.site)}</td><td>${esc(d.country)}</td><td>${esc(d.computer)}</td><td class="num">${Math.round(d.dive.depth[d.dive.depth.length - 1][0] / 60)} min</td><td class="num">${depthLabel(d.maxDepth)}</td></tr>`)
    .reverse()
    .join('');
  // Before any file: what the feature does. After: the dives of the file.
  const body = !read ? `<p>${t('ssIntro')}</p>` : dives.length ? `<table class="compare"><tbody>${rows}</tbody></table>` : `<p>${t('ssBad')}</p>`;
  dlg.innerHTML = `<h2>${t(read ? 'ssTitle' : 'ssIntroTitle')} <span class="ss-badge">${t('ssBadge')}</span></h2>
    <div class="ss-disclaimer" role="note"><strong>⚠ ${t('ssWarnTitle')}</strong><p>${t('ssWarn')}</p></div>
    ${body}
    <div class="button-row"><button type="button" class="btn${read ? '' : ' primary'}" data-ss="other">${t(read ? 'ssOther' : 'ssPick')}</button><button type="button" class="btn" data-ss="close">✕</button></div>`;
  dlg.addEventListener('close', () => dlg.remove());
  dlg.addEventListener('click', (e) => {
    const act = (e.target as HTMLElement).closest<HTMLElement>('[data-ss]')?.dataset.ss;
    if (!act) return;
    dlg.close();
    dlg.remove();
    if (act === 'other') pickFile();
    else if (act !== 'close') play(Number(act));
  });
  document.body.append(dlg);
  dlg.showModal();
}

/** The logbook's button: what the feature does, or the dives of the file already read. */
export function openSubsurface(): void {
  showList();
}
