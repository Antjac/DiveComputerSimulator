// Drawn profile: points put on a depth / time chart, followed exactly as drawn (an imposed profile,
// engine/script.ts). The diver does not make the stops the computer asks for: a stop left out of the
// drawing is a stop missed. Two ways: "Replay" plays it on reset computers, outside the logbook (main gas,
// tank, breathing rate and transmitter of the Settings tab); "Dive this profile" dives it now, from the
// diver's current state (tissues, gear, gases that can be switched), and the dive goes to the logbook like
// any other; "Save to the logbook" does the same at once, without showing it (the shown computer's alerts
// are recorded, not explained). The last profile is kept in the browser.
import type { Series } from '../engine/script';
import { lang, t } from '../i18n';
import { FT_PER_M, depthLabel, depthUnit, depthVal, imperial, rateLabel } from '../units';
import { recordAlerts } from './alertHelp';
import { exerciseBusy } from './exercises';
import { advance } from './loop';
import { openRecap, trackRecap } from './recap';
import { refresh } from './render';
import { tourRunning } from './guidedTour';
import { renderControls } from './settings';
import { startImportedReplay, stopReplay } from './replay';
import { $, app, compactMq, session } from './state';
import { showTabs } from './tabs';

const STORE = 'divesim.drawnProfile';
/** Surface time before the dive (s): the computers are switched on at the surface. */
const LEAD = 60;
/** Steps the points snap to: 15 s, 0.5 m. */
const T_STEP = 15;
const D_STEP = 0.5;
const MAX_DEPTH = 100;
/** Ascents faster than this (m/min) are drawn in orange: a mark on the drawing, not a computer's limit. */
const FAST = 10;
/** Ascent rate given to the surface point when a point is added after it (m/s). */
const UP = 9 / 60;
/** Example profile: 20 m for 18 min, 3 min stop at 5 m. Times in s, depths in m. */
const EXAMPLE: Series = [[0, 0], [120, 20], [1200, 20], [1320, 5], [1500, 5], [1560, 0]];

/** Points [time (s), depth (m)]: the first at 0 s at the surface, the last at the surface. */
let pts: Series = load();
let selected = -1;

function load(): Series {
  try {
    const p = JSON.parse(localStorage.getItem(STORE) ?? 'null') as Series | null;
    if (Array.isArray(p) && p.length >= 3 && p.every((x) => Array.isArray(x) && x.every(Number.isFinite))) return p;
  } catch {
    /* storage unavailable or damaged */
  }
  return EXAMPLE.map((p) => [...p] as [number, number]);
}

function save(): void {
  try {
    localStorage.setItem(STORE, JSON.stringify(pts));
  } catch {
    /* storage unavailable: kept for this visit */
  }
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const snap = (v: number, step: number) => Math.round(v / step) * step;
const maxDepth = () => Math.max(...pts.map((p) => p[1]));
const playable = () => maxDepth() >= 2;

interface Scale { tMax: number; dMax: number; w: number; h: number }
const PAD = { l: 46, r: 14, t: 12, b: 30 };

/** Axes with room after the last point and under the deepest one, so a point can be dragged further. */
function scaleFor(w: number): Scale {
  const last = pts[pts.length - 1][0];
  return {
    tMax: Math.max(1200, Math.ceil((last * 1.2 + 120) / 300) * 300),
    dMax: Math.min(MAX_DEPTH, Math.max(10, Math.ceil((maxDepth() * 1.2 + 2) / 5) * 5)),
    w,
    h: compactMq.matches ? 240 : 300,
  };
}

const xOf = (s: Scale, time: number) => PAD.l + (time / s.tMax) * (s.w - PAD.l - PAD.r);
const yOf = (s: Scale, depth: number) => PAD.t + (depth / s.dMax) * (s.h - PAD.t - PAD.b);
const timeOf = (s: Scale, x: number) => ((x - PAD.l) / (s.w - PAD.l - PAD.r)) * s.tMax;
const depthOf = (s: Scale, y: number) => ((y - PAD.t) / (s.h - PAD.t - PAD.b)) * s.dMax;

/** Rate of segment i → i+1 (m/min, positive going up). */
const rateOf = (i: number) => ((pts[i][1] - pts[i + 1][1]) / (pts[i + 1][0] - pts[i][0])) * 60;

function chartSvg(s: Scale): string {
  const parts: string[] = [];
  // Grid: every 5 min, or more when the labels would be too close (phones, long dives); every 5 m (10 deeper), in the display unit.
  const tStep = [300, 600, 1200, 1800, 3600].find((x) => xOf(s, x) - xOf(s, 0) >= 48) ?? 3600;
  for (let x = 0; x <= s.tMax; x += tStep) {
    parts.push(`<line class="dp-grid" x1="${xOf(s, x)}" x2="${xOf(s, x)}" y1="${PAD.t}" y2="${s.h - PAD.b}"/>`);
    parts.push(`<text class="dp-axis" x="${xOf(s, x)}" y="${s.h - PAD.b + 16}" text-anchor="${x + tStep > s.tMax ? 'end' : 'middle'}">${x / 60}${x + tStep > s.tMax ? ' min' : ''}</text>`);
  }
  const unitMax = depthVal(s.dMax);
  const dStep = imperial() ? (unitMax > 130 ? 30 : 15) : s.dMax > 40 ? 10 : 5;
  for (let v = 0; v <= unitMax + 1e-6; v += dStep) {
    const y = yOf(s, imperial() ? v / FT_PER_M : v);
    parts.push(`<line class="dp-grid" x1="${PAD.l}" x2="${s.w - PAD.r}" y1="${y}" y2="${y}"/>`);
    parts.push(`<text class="dp-axis" x="${PAD.l - 6}" y="${y + 4}" text-anchor="end">${v || `0 ${depthUnit()}`}</text>`);
  }
  // Profile: water under the line, then each segment, orange when it goes up fast.
  const line = pts.map(([time, d]) => `${xOf(s, time)},${yOf(s, d)}`).join(' ');
  parts.push(`<polygon class="dp-water" points="${xOf(s, 0)},${yOf(s, 0)} ${line} ${xOf(s, pts[pts.length - 1][0])},${yOf(s, 0)}"/>`);
  for (let i = 0; i < pts.length - 1; i++) {
    const r = rateOf(i);
    const [x1, y1, x2, y2] = [xOf(s, pts[i][0]), yOf(s, pts[i][1]), xOf(s, pts[i + 1][0]), yOf(s, pts[i + 1][1])];
    parts.push(`<line class="dp-seg${r > FAST + 1e-6 ? ' fast' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
    // Rate of the segments that change depth (not a slow drift), when there is room for it.
    if (Math.abs(r) >= 0.5 && Math.hypot(x2 - x1, y2 - y1) > 70) {
      parts.push(`<text class="dp-rate${r > FAST + 1e-6 ? ' fast' : ''}" x="${(x1 + x2) / 2 + 6}" y="${(y1 + y2) / 2 - 6}">${r > 0 ? '↑' : '↓'} ${rateLabel(Math.abs(r))}</text>`);
    }
  }
  pts.forEach(([time, d], i) => {
    const fixed = i === 0;
    parts.push(`<circle class="dp-pt${i === selected ? ' on' : ''}${fixed ? ' fixed' : ''}" cx="${xOf(s, time)}" cy="${yOf(s, d)}" r="${i === selected ? 7 : 5.5}"/>`);
    if (!fixed) parts.push(`<circle class="dp-hit" data-pt="${i}" cx="${xOf(s, time)}" cy="${yOf(s, d)}" r="16"/>`);
  });
  return `<svg class="dp-svg" width="${s.w}" height="${s.h}" viewBox="0 0 ${s.w} ${s.h}">${parts.join('')}</svg>`;
}

let dlg: HTMLDialogElement | null = null;
/** Frozen while a point is dragged: the axes do not move under the finger. */
let frozen: Scale | null = null;
let dragging = -1;

function scale(): Scale {
  return frozen ?? scaleFor(Math.max(280, dlg!.querySelector<HTMLElement>('.dp-chart')!.clientWidth));
}

function render(): void {
  if (!dlg) return;
  const s = scale();
  dlg.querySelector('.dp-chart')!.innerHTML = chartSvg(s);
  const end = pts[pts.length - 1][0];
  const fast = pts.slice(0, -1).some((_, i) => rateOf(i) > FAST + 1e-6);
  dlg.querySelector('.dp-sum')!.innerHTML =
    `${t('duration')} ${mmss(end)} · ${t('maxDepth')} ${depthLabel(maxDepth())}${fast ? ` · <span class="dp-fast">${t('dpFast').replace('{r}', rateLabel(FAST))}</span>` : ''}`;
  const edit = dlg.querySelector<HTMLElement>('.dp-point')!;
  const p = pts[selected];
  edit.hidden = !p || selected === 0;
  if (p && selected > 0) {
    const time = edit.querySelector<HTMLInputElement>('[name="t"]')!;
    const depth = edit.querySelector<HTMLInputElement>('[name="d"]')!;
    if (document.activeElement !== time) time.value = String(+(p[0] / 60).toFixed(2));
    if (document.activeElement !== depth) depth.value = String(+depthVal(p[1]).toFixed(1));
    depth.disabled = selected === pts.length - 1; // the last point stays at the surface
    edit.querySelector<HTMLButtonElement>('[data-dp="del"]')!.disabled = selected === pts.length - 1 || pts.length <= 3;
  }
  dlg.querySelector<HTMLButtonElement>('[data-dp="play"]')!.disabled = !playable();
  for (const [act, help] of [['dive', 'dpDiveHelp'], ['save', 'dpSaveHelp']] as const) {
    const b = dlg.querySelector<HTMLButtonElement>(`[data-dp="${act}"]`)!;
    b.disabled = !playable() || !canDive();
    b.title = t(canDive() ? help : 'dpDiveBusy');
  }
}

/** A drawn profile can be dived now: at the surface between dives, nothing else going on. */
const canDive = () => !session.inDive && !session.scripted && !session.emergency && !app.replaying && !exerciseBusy() && !tourRunning();

/** Surface time before the descent of a profile dived live (s). */
const LIVE_LEAD = 10;

/** The diver starts following the profile, from the surface now. */
function follow(): void {
  const at = (time: number): number => session.clock + LIVE_LEAD + time;
  session.followScript({
    depth: pts.map(([time, d]) => [at(time), d]), gases: [{ ...session.backGas }], tank: { ...session.tank },
    switches: [], pressure: [], temperature: [], ownGear: true,
  });
}

/** Seconds simulated between two looks at the shown computer (alerts, recap) when saving at once. */
const LOOK_EVERY = 2;

/**
 * Dives the profile at once, without drawing it: the dive is closed and saved to the logbook, the diver
 * is at the surface after it (as after "Dive this profile"). The shown computer is looked at every
 * LOOK_EVERY s for its alerts and the recap, without sounds nor explanations.
 */
function saveNow(): void {
  if (!playable() || !canDive()) return;
  dlg?.close();
  const wait = document.createElement('dialog');
  wait.className = 'modal';
  wait.innerHTML = `<p>${t('dpSaving')}</p>`;
  document.body.append(wait);
  wait.showModal();
  // The simulation blocks the page: let the message be drawn first.
  setTimeout(() => {
    const dives = session.log.length;
    follow();
    const end = session.clock + LIVE_LEAD + pts[pts.length - 1][0] + 600; // the dive closes after 3 min at the surface
    while (session.log.length === dives && !session.emergency && session.clock < end) {
      advance(LOOK_EVERY, session.inDive ? 0.5 : LOOK_EVERY);
      const v = app.active.compute(session);
      session.reportedCeiling = v.ceiling;
      const out = { innerHTML: '' };
      app.active.render(out as HTMLElement, v, session, lang());
      recordAlerts(v, out.innerHTML);
      trackRecap(v);
    }
    wait.close();
    wait.remove();
    refresh(true);
    // The recap opens as at the end of any dive (it did not while the message was shown).
    if (session.log.length > dives && app.recapAuto && app.selectedDive) openRecap(app.selectedDive);
  }, 50);
}

/** Dives the profile now: the diver follows it, the dive goes to the logbook. */
function dive(): void {
  if (!playable() || !canDive()) return;
  dlg?.close();
  follow();
  app.paused = false;
  // Phones: the sheet opened for the logbook would hide the dive.
  if (compactMq.matches) {
    app.sheetOpen = false;
    showTabs();
  }
  renderControls();
}

/** Called on every refresh: the banner of a profile dived live, and its button to take back control. */
export function updateScriptBar(): void {
  const bar = $('script-bar');
  const on = session.scripted && !app.replaying;
  if (bar.hidden === !on) return;
  bar.hidden = !on;
  if (on) bar.innerHTML = `<span class="rp-badge">${t('dpTitle')}</span><span class="sb-text">${t('dpLive')}</span><button type="button" class="btn" data-sb="leave">${t('dpLeave')}</button>`;
}

export function setupDrawProfile(): void {
  $('script-bar').addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('[data-sb="leave"]')) {
      session.leaveScript();
      updateScriptBar();
    }
  });
}

/** Moves point i to (time, depth), kept between its neighbours and on the steps. */
function place(i: number, time: number, depth: number, s: Scale | null): void {
  const last = i === pts.length - 1;
  const lo = pts[i - 1][0] + T_STEP;
  const hi = last ? (s ? s.tMax : Infinity) : pts[i + 1][0] - T_STEP;
  pts[i] = [Math.min(hi, Math.max(lo, snap(time, T_STEP))), last ? 0 : Math.min(s ? s.dMax : MAX_DEPTH, MAX_DEPTH, Math.max(0, snap(depth, D_STEP)))];
}

/** Adds a point at (time, depth): between the points around it, or before the surface point when after it. */
function insert(time: number, depth: number): number {
  time = Math.max(T_STEP, snap(time, T_STEP));
  depth = Math.min(MAX_DEPTH, Math.max(0, snap(depth, D_STEP)));
  let i = pts.findIndex((p) => p[0] >= time);
  if (i === -1 || i === pts.length - 1) {
    // After the surface point, or between the last two: it moves on, reached at UP from the new point.
    i = pts.length - 1;
    if (time <= pts[i - 1][0]) return -1;
    pts[i] = [Math.max(pts[i][0], snap(time + Math.max(T_STEP, depth / UP), T_STEP)), 0];
  } else if (pts[i][0] === time || time - pts[i - 1][0] < T_STEP || pts[i][0] - time < T_STEP) return -1;
  pts.splice(i, 0, [time, depth]);
  return i;
}

function pointer(e: PointerEvent, s: Scale): [number, number] {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
  return [timeOf(s, e.clientX - r.left), depthOf(s, e.clientY - r.top)];
}

function play(): void {
  if (!playable()) return;
  dlg?.close();
  if (app.replaying) stopReplay(false);
  const at = (time: number): number => time + LEAD;
  const gas = { ...session.backGas };
  startImportedReplay(
    [{ depth: pts.map(([time, d]) => [at(time), d]), gases: [gas], tank: { ...session.tank }, switches: [[at(0), 0]], pressure: [], temperature: [] }],
    { number: 1, title: t('dpTitle'), note: t('dpNote'), another: openDrawProfile, anotherLabel: t('dpEdit'), transmitter: session.transmitterOn },
  );
}

/** The window: the chart, the selected point's values, the buttons. */
export function openDrawProfile(): void {
  if (dlg) return;
  selected = -1;
  dlg = document.createElement('dialog');
  dlg.className = 'modal draw-profile';
  dlg.innerHTML = `<h2>${t('dpTitle')}</h2>
    <p class="muted small">${t('dpHelp')}</p>
    <div class="dp-chart"></div>
    <p class="dp-sum small"></p>
    <div class="dp-point" hidden>
      <label>${t('dpTime')} <input type="number" name="t" min="0" step="0.25" inputmode="decimal"> min</label>
      <label>${t('dpDepth')} <input type="number" name="d" min="0" step="${imperial() ? 1 : 0.5}" inputmode="decimal"> ${depthUnit()}</label>
      <button type="button" class="btn small" data-dp="del">${t('dpDelete')}</button>
    </div>
    <p class="muted small">${t('dpNote')}</p>
    <div class="button-row">
      <button type="button" class="btn" data-dp="example">${t('dpExample')}</button>
      <span class="rp-gap"></span>
      <button type="button" class="btn" data-dp="play" title="${t('dpPlayHelp')}">${t('dpPlay')}</button>
      <button type="button" class="btn" data-dp="dive">${t('dpDive')}</button>
      <button type="button" class="btn primary" data-dp="save">${t('dpSave')}</button>
      <button type="button" class="btn" data-dp="close">✕</button>
    </div>`;
  const chart = dlg.querySelector<HTMLElement>('.dp-chart')!;
  chart.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    frozen = scale();
    const hit = (e.target as Element).closest<SVGElement>('[data-pt]');
    if (hit) selected = Number(hit.dataset.pt);
    else {
      const [time, depth] = pointer(e, frozen);
      selected = time > 0 && time <= frozen.tMax && depth >= -1 ? insert(time, depth) : -1;
    }
    dragging = selected;
    if (dragging > 0) chart.setPointerCapture(e.pointerId);
    else frozen = null;
    e.preventDefault();
    render();
  });
  chart.addEventListener('pointermove', (e) => {
    if (dragging <= 0 || !frozen) return;
    const [time, depth] = pointer(e, frozen);
    place(dragging, time, depth, frozen);
    render();
  });
  const drop = () => {
    if (dragging < 0) return;
    dragging = -1;
    frozen = null;
    save();
    render();
  };
  chart.addEventListener('pointerup', drop);
  chart.addEventListener('pointercancel', drop);
  dlg.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    const v = parseFloat(el.value);
    if (selected <= 0 || !Number.isFinite(v)) return;
    const [time, depth] = pts[selected];
    if (el.name === 't') place(selected, v * 60, depth, null);
    else if (el.name === 'd') place(selected, time, imperial() ? v / FT_PER_M : v, null);
    save();
    render();
  });
  dlg.addEventListener('change', () => render()); // shows the value kept once the field is left
  dlg.addEventListener('keydown', (e) => {
    const field = (e.target as HTMLElement).tagName === 'INPUT';
    if (!field && (e.key === 'Delete' || e.key === 'Backspace') && remove()) e.preventDefault();
  });
  dlg.addEventListener('click', (e) => {
    const act = (e.target as HTMLElement).closest<HTMLElement>('[data-dp]')?.dataset.dp;
    if (act === 'close') dlg?.close();
    else if (act === 'play') play();
    else if (act === 'dive') dive();
    else if (act === 'save') saveNow();
    else if (act === 'del') remove();
    else if (act === 'example') {
      pts = EXAMPLE.map((p) => [...p] as [number, number]);
      selected = -1;
      save();
      render();
    }
  });
  dlg.addEventListener('close', () => {
    dlg?.remove();
    dlg = null;
  });
  document.body.append(dlg);
  dlg.showModal();
  render();
}

/** Deletes the selected point (not the first or the last). */
function remove(): boolean {
  if (selected <= 0 || selected >= pts.length - 1 || pts.length <= 3) return false;
  pts.splice(selected, 1);
  selected = -1;
  save();
  render();
  return true;
}
