// Logbook tab: the closed dives, saved in the browser (app/diveStore.ts), most recent first; a click on
// a row draws its profile, its recap button opens its recap (app/recap.ts), its replay button replays it (app/replay.ts). Export / import with the configuration
// (app/backup.ts), clear.
import { hmm } from '../computers/base';
import { gasLabel } from '../engine/buhlmann';
import { isI18nKey, lang, t, type I18nKey } from '../i18n';
import { icon } from '../ui/icons';
import { depthLabel, pressText, pressUnit, tempUnit, tempVal } from '../units';
import { NAME_MAX, allRecords, clearRecords, findRecord, persistent, renameRecord } from './diveStore';
import { savePrefs } from './prefs';
import { openRecap } from './recap';
import { refresh } from './render';
import { startReplay } from './replay';
import { openDrawProfile } from './drawProfile';
import { openSubsurface } from './subsurface';
import { $, app } from './state';

/** Dive type from the surface interval before it (s): under 15 min consecutive, under 12 h repetitive. */
function diveType(si: number | null): I18nKey {
  if (si === null || si >= 12 * 3600) return 'diveSingle';
  return si < 15 * 60 ? 'diveConsecutive' : 'diveRepetitive';
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The dive whose name is being typed (null: none). */
let naming: string | null = null;

function nameCell(id: string, name: string | undefined): string {
  if (naming === id) {
    return `<td class="log-name"><input type="text" class="log-name-input" maxlength="${NAME_MAX}" value="${esc(name ?? '')}" placeholder="${t('logNamePh')}" aria-label="${t('logName')}"></td>`;
  }
  return `<td class="log-name"><span>${esc(name ?? '')}</span><button type="button" class="btn small log-rename" data-log-rename="${esc(id)}" title="${t('logRename')}" aria-label="${t('logRename')}">✎</button></td>`;
}

/** Keeps (or drops) the name typed, and shows the logbook again. */
function endNaming(keep: boolean): void {
  if (!naming) return;
  const input = $('logbook').querySelector<HTMLInputElement>('.log-name-input');
  const id = naming;
  naming = null;
  if (keep && input && findRecord(id)) renameRecord(id, input.value);
  renderLog();
  refresh();
}

/** "Clear" clicked once: the button asks for confirmation for a few seconds. */
let confirmClear = 0;

export function renderLog(): void {
  const el = $('logbook');
  const list = allRecords();
  const tools = `<div class="log-tools">
      <button type="button" class="btn small" data-backup="export" title="${t('logExportHelp')}">${icon('download')}${t('logExportShort')}</button>
      <button type="button" class="btn small" data-backup="import" title="${t('logImportHelp')}">${icon('upload')}${t('logImport')}</button>
      <button type="button" class="btn small ${confirmClear ? 'danger' : ''}" data-log-act="clear" title="${t('logClear')}" ${list.length ? '' : 'disabled'}>${icon('trash')}${t(confirmClear ? 'logClearConfirm' : 'logClearShort')}</button>
      <button type="button" class="btn small" data-log-act="draw" title="${t('dpHelpShort')}">${icon('profile')}${t('dpOpen')}</button>
      <button type="button" class="btn small" data-log-act="ssrf" title="${t('ssHelp')}">${icon('replay')}Subsurface… <span class="ss-badge">${t('ssBadge')}</span></button>
      <label class="log-auto"><input type="checkbox" data-log-act="auto" ${app.recapAuto ? 'checked' : ''}> ${t('logAuto')}</label>
    </div>
    <p class="muted small">${t(persistent() ? 'logSaved' : 'logMemory')}</p>`;
  if (!list.length) {
    el.innerHTML = `${tools}<p class="muted">${t('noDives')}</p>`;
    return;
  }
  const head = `<thead><tr><th>#</th><th>${t('logDate')}</th><th>${t('logName')}</th><th>${t('logComputer')}</th><th>${t('duration')}</th><th>${t('maxDepth')}</th><th>${t('avgDepth')}</th><th>${t('gas')}</th><th>${t('minTemp')}</th><th>${t('si')}</th><th title="${t('diveTypeHelp')}">${t('diveType')}</th><th>${t('tankCol')}</th><th>CNS</th><th>${t('alarms')}</th><th></th></tr></thead>`;
  const locale = lang() === 'fr' ? 'fr-FR' : 'en-GB';
  const rows = list
    .map((r, i) => {
      const d = r.entry;
      const date = new Date(r.savedAt).toLocaleString(locale, { dateStyle: 'short', timeStyle: 'short' });
      const cut = d.interrupted ? `<span class="log-cut" title="${t('logInterrupted')}" aria-label="${t('logInterrupted')}">⛔</span>` : '';
      return `<tr data-log="${esc(r.id)}" class="${r.id === app.selectedDive ? 'active' : ''}${d.interrupted ? ' interrupted' : ''}">
      <td>${cut}${i + 1}</td><td class="num">${esc(date)}</td>${nameCell(r.id, r.name)}<td>${esc(r.computer.name)}</td><td class="num">${Math.round(d.duration / 60)} min</td><td class="num">${depthLabel(d.maxDepth)}</td>
      <td class="num">${depthLabel(d.avgDepth)}</td><td>${(d.gasesUsed ?? [d.gas]).map((g) => (g.o2 >= 0.995 ? 'O₂' : gasLabel(g))).join(' + ')}</td><td class="num">${tempVal(d.minTemp).toFixed(0)} ${tempUnit()}</td>
      <td class="num">${d.surfaceIntervalBefore === null ? '—' : hmm(d.surfaceIntervalBefore / 60)}</td><td>${t(diveType(d.surfaceIntervalBefore))}</td>
      <td class="num">${pressText(d.tankStart)} → ${pressText(d.tankEnd)} ${pressUnit()}</td><td class="num">${d.cnsEnd.toFixed(0)} %</td>
      <td>${d.alarms.length ? d.alarms.map((a) => esc(isI18nKey(a) ? t(a) : a)).join(', ') : t('none')}</td>
      <td class="log-acts"><button type="button" class="btn small log-recap" data-recap="${esc(r.id)}" title="${t('logRecap')}" aria-label="${t('logRecap')}">${icon('recap')}</button>${
        r.replay ? `<button type="button" class="btn small log-recap" data-log-replay="${esc(r.id)}" title="${t('rcReplay')} — ${t('rcReplayHelp')}" aria-label="${t('rcReplay')}">${icon('replay')}</button>` : ''
      }</td></tr>`;
    })
    .reverse()
    .join('');
  el.innerHTML = `${tools}<table class="compare">${head}<tbody>${rows}</tbody></table>`;
}

export function setupLogbook(): void {
  const el = $('logbook');
  el.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const recap = target.closest<HTMLElement>('[data-recap]');
    if (recap) {
      app.selectedDive = recap.dataset.recap!;
      renderLog();
      refresh();
      openRecap(app.selectedDive);
      return;
    }
    const rename = target.closest<HTMLElement>('[data-log-rename]');
    if (rename) {
      naming = rename.dataset.logRename!;
      renderLog();
      const input = el.querySelector<HTMLInputElement>('.log-name-input');
      input?.focus();
      input?.select();
      return;
    }
    if (target.closest('.log-name-input')) return;
    const replay = target.closest<HTMLButtonElement>('[data-log-replay]');
    if (replay) {
      startReplay(replay.dataset.logReplay!, false); // does nothing during an exercise, the guided tour or another replay
      return;
    }
    const act = target.closest<HTMLElement>('[data-log-act]')?.dataset.logAct;
    if (act === 'ssrf') return openSubsurface();
    if (act === 'draw') return openDrawProfile();
    if (act === 'clear') {
      if (confirmClear) {
        window.clearTimeout(confirmClear);
        confirmClear = 0;
        clearRecords();
        app.selectedDive = null;
        refresh();
      } else {
        confirmClear = window.setTimeout(() => {
          confirmClear = 0;
          renderLog();
        }, 4000);
      }
      renderLog();
      return;
    }
    if (act) return;
    const row = target.closest<HTMLElement>('[data-log]');
    if (!row) return;
    app.selectedDive = row.dataset.log!;
    renderLog();
    refresh();
  });
  el.addEventListener('keydown', (e) => {
    if (!(e.target as HTMLElement).classList.contains('log-name-input')) return;
    e.stopPropagation(); // not the simulation's keys
    if (e.key === 'Enter') endNaming(true);
    else if (e.key === 'Escape') endNaming(false);
  });
  el.addEventListener('focusout', (e) => {
    if ((e.target as HTMLElement).classList.contains('log-name-input')) endNaming(true);
  });
  el.addEventListener('change', (e) => {
    const input = e.target as HTMLInputElement;
    if (input.dataset.logAct !== 'auto') return;
    app.recapAuto = input.checked;
    savePrefs();
  });
}
