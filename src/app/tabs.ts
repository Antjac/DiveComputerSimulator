// Side panel tabs (Settings, Compare, Tissues, Logbook). On phones (compactMq) the tabs sit in a
// bottom bar and open a sheet over the water column: closed at start, a tap on the open tab (or ✕)
// closes it.
import { t } from '../i18n';
import { icon } from '../ui/icons';
import { savePrefs } from './prefs';
import { refresh } from './render';
import { $, app, compactMq } from './state';

/** The enlarged sheet kept small for now (alert, guided tour, exercise): the user's choice stays. */
let held = false;

/** Phones: the sheet covers the whole page under the header. */
function sheetBig(): boolean {
  return app.sheetBig && !held;
}

/** Back to the normal size so that the computer shows, until the sheet is closed or enlarged again. */
export function shrinkSheet(): void {
  if (held) return;
  held = true;
  renderSheetSize();
}

let alarmsSeen: string[] = [];

/** A new alarm of the shown computer uncovers it (render.ts, at each refresh). */
export function watchSheet(alarms: readonly string[]): void {
  const fresh = alarms.some((a) => !alarmsSeen.includes(a));
  alarmsSeen = [...alarms];
  if (fresh && compactMq.matches && app.sheetOpen && sheetBig() && !app.paused) shrinkSheet();
}

function renderSheetSize(): void {
  const b = $('sheet-grow');
  const big = sheetBig();
  b.dataset.i18nTitle = big ? 'sheetShrink' : 'sheetGrow'; // applyI18n (language.ts)
  b.title = t(big ? 'sheetShrink' : 'sheetGrow');
  b.setAttribute('aria-label', b.title);
  b.innerHTML = icon(big ? 'chevronDown' : 'chevronUp');
  placeSheet();
}

function setSheetBig(big: boolean): void {
  app.sheetBig = big;
  held = false;
  savePrefs();
  renderSheetSize();
  refresh();
}

function closeSheet(): void {
  app.sheetOpen = false;
  held = false;
  showTabs();
}

export function showTabs(redraw = true): void {
  const open = app.sheetOpen || !compactMq.matches;
  document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((x) => x.classList.toggle('on', open && x.dataset.tab === app.activeTab));
  document.querySelectorAll<HTMLElement>('[data-pane]').forEach((p) => (p.hidden = !open || p.dataset.pane !== app.activeTab));
  $('sheet').classList.toggle('open', open);
  renderSheetSize();
  // Phones: the open tab's name heads the sheet (same i18n key as its button, so applyI18n follows it).
  const btn = document.querySelector<HTMLButtonElement>(`[data-tab="${app.activeTab}"]`);
  const title = $('sheet-title');
  title.dataset.i18n = btn?.dataset.i18n ?? '';
  title.textContent = btn?.textContent ?? '';
  if (redraw) refresh();
}

/** Is the given tab's pane on screen? */
export function paneShown(tab: string): boolean {
  return app.activeTab === tab && (app.sheetOpen || !compactMq.matches);
}

/** The sheet covers the water column exactly, never the computer; enlarged, the whole page under the header. */
function placeSheet(): void {
  const main = document.querySelector('.app')!.getBoundingClientRect();
  const sp = document.querySelector('.scene-panel')!.getBoundingClientRect();
  const pr = document.querySelector('.side-panel')!.getBoundingClientRect();
  const big = sheetBig();
  const st = $('sheet').style;
  st.setProperty('--sheet-left', `${big ? 0 : sp.left - pr.left}px`);
  st.setProperty('--sheet-w', `${big ? pr.width : sp.width}px`);
  st.setProperty('--sheet-h', `${pr.top - (big ? main.top + 4 : sp.top)}px`);
}

/** Title band of the sheet dragged up (enlarge) or down (shrink, then close). */
function setupSheetDrag(): void {
  const title = $('sheet-title');
  let y0: number | null = null;
  title.addEventListener('pointerdown', (e) => {
    y0 = e.clientY;
    title.setPointerCapture(e.pointerId);
  });
  title.addEventListener('pointercancel', () => (y0 = null));
  title.addEventListener('pointerup', (e) => {
    const dy = y0 === null ? 0 : e.clientY - y0;
    y0 = null;
    if (dy < -30) setSheetBig(true);
    else if (dy > 30) {
      if (sheetBig()) setSheetBig(false);
      else closeSheet();
    }
  });
}

export function setupTabs(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b) =>
    b.addEventListener('click', () => {
      app.sheetOpen = !(compactMq.matches && app.sheetOpen && app.activeTab === b.dataset.tab);
      app.activeTab = b.dataset.tab!;
      if (!app.sheetOpen) held = false;
      showTabs();
    }),
  );
  $('sheet-close').addEventListener('click', closeSheet);
  $('sheet-grow').addEventListener('click', () => setSheetBig(!sheetBig()));
  setupSheetDrag();
  $('compare-note').addEventListener('click', () => $('compare-note').classList.toggle('unfold'));
  compactMq.addEventListener('change', () => showTabs());
  showTabs(false);
  const sizes = new ResizeObserver(placeSheet);
  for (const s of ['.app', '.scene-panel']) sizes.observe(document.querySelector(s)!);

  // Phones: the notice under the device and the algorithm notes are cut to one line; a tap unfolds them.
  $('device-caption').addEventListener('click', () => $('device-caption').classList.toggle('unfold'));
}
