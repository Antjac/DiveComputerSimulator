// Phone layout (compactMq, styles/mobile.css). The header keeps the computer list and a ⋯ menu holding
// the other header buttons; the ▲ ■ ▼ depth buttons leave the water column for the time bar, within
// thumb reach; the water column is a band that a button enlarges. The elements are moved, not copied
// (their listeners follow them), and put back on wider screens.
import { t } from '../i18n';
import { icon } from '../ui/icons';
import { $, app, compactMq, q } from './state';

/** Header controls that go into the ⋯ menu, in the menu's order. */
const MENU_ITEMS = ['#tour-open', '#mn90-open', '#alert-help-toggle', '#sound-toggle', '#tips-toggle', '#about-open', '.app-header .seg-toggle'];

/** Moves `el` into `parent` and returns what puts it back where it was. */
function move(el: Element, parent: Element, before: Node | null = null): () => void {
  const mark = document.createComment('');
  el.replaceWith(mark);
  parent.insertBefore(el, before);
  return () => mark.replaceWith(el);
}

let restore: (() => void)[] = [];

function relocate(): void {
  const on = compactMq.matches;
  if (on === restore.length > 0) return;
  if (on) {
    restore = MENU_ITEMS.map((s) => move(q(s)!, $('more-menu')));
    restore.push(move(q('.scene-ctl:not(.turn)')!, $('time-bar'), $('time-bar').firstChild));
  } else {
    restore.reverse().forEach((back) => back());
    restore = [];
    setMenu(false);
  }
}

/** The menu rows say where each switch stands (the header icons only dim). */
function renderMenuStates(): void {
  const state = (id: string, text: string) => ($(id).querySelector('.mstate')!.textContent = text);
  state('sound-toggle', t(app.sound ? 'enabled' : 'disabled'));
  state('tips-toggle', t(app.tips ? 'enabled' : 'disabled'));
  state('alert-help-toggle', t(app.alertHelp === 'off' ? 'disabled' : app.alertHelp === 'pause' ? 'mAlertsPause' : 'mAlertsBubble'));
}

function setMenu(open: boolean): void {
  $('more-menu').hidden = !open;
  $('more-btn').setAttribute('aria-expanded', String(open));
  if (open) renderMenuStates();
}

/** Water column enlarged over part of the computer's room. */
function setSceneBig(big: boolean): void {
  q('.app')!.classList.toggle('scene-big', big);
  const b = $('scene-size');
  b.dataset.i18nTitle = big ? 'sceneShrink' : 'sceneGrow'; // applyI18n (language.ts)
  b.title = t(big ? 'sceneShrink' : 'sceneGrow');
  b.setAttribute('aria-label', b.title);
  b.innerHTML = icon(big ? 'collapse' : 'expand');
}

export function setupMobile(): void {
  relocate();
  compactMq.addEventListener('change', relocate);
  $('more-btn').addEventListener('click', () => setMenu($('more-menu').hidden === true));
  $('more-menu').addEventListener('click', (e) => {
    const id = (e.target as HTMLElement).closest('button')?.id;
    // These open something over the page; the switches and the language leave the menu open.
    if (id === 'tour-open' || id === 'mn90-open' || id === 'about-open') setMenu(false);
    else renderMenuStates(); // after the button's own listener
  });
  document.addEventListener('pointerdown', (e) => {
    if (!(e.target as Element).closest('#more-menu, #more-btn')) setMenu(false);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });
  setSceneBig(false);
  $('scene-size').addEventListener('click', () => setSceneBig(!q('.app')!.classList.contains('scene-big')));
}
