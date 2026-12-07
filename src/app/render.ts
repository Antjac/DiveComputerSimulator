// Refresh of everything that follows the dive: the computer, its alarms, the comparison, the water
// column overlays, the HUD, the profile and tissue charts.
import { hmm, type ComputerView } from '../computers/base';
import { lang, t, type I18nKey } from '../i18n';
import { ProfileChart, TissueChart } from '../ui/charts';
import { renderGauge } from '../ui/gauge';
import { Scene } from '../ui/scene';
import { depthLabel, depthUnit, depthVal, rateLabel } from '../units';
import { alarmSeverity, alertMarkers, explainMarker, updateAlertHelp } from './alertHelp';
import { updateAlertSounds } from './alertSounds';
import { updateBoat } from './boat';
import { renderCompare } from './compare';
import { renderMn90 } from './mn90';
import { shownRecord, trackRecap } from './recap';
import { updateExercise } from './exercises';
import { decorateButtons, fitDevice } from './device';
import { replayRecord, updateReplayBar } from './replay';
import { updateScriptBar } from './drawProfile';
import { renderRescue } from './rescue';
import { savePrefs } from './prefs';
import { renderControls } from './settings';
import { $, app, computers, session } from './state';
import { paneShown, watchSheet } from './tabs';
import { renderTissues } from './tissues';

export const scene = new Scene($<HTMLCanvasElement>('scene'), session);
export const profileChart = new ProfileChart($<HTMLCanvasElement>('profile'), $('profile-tip'));
profileChart.onMarker = explainMarker;
export const tissueChart = new TissueChart($<HTMLCanvasElement>('tissues'), $('tissue-tip'));

function fmtClock(sec: number): string {
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  return `${d > 0 ? `J${d + 1} ` : ''}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Red zone of the analog pressure gauge (bar): the usual 0–50 bar of a submersible pressure gauge. */
const SPG_RED_ZONE = 50;

/** Analog pressure gauge next to the computer when the tank data is not shown on it, or when chosen with the transmitter. */
function renderSpg(v: ComputerView): void {
  const el = $('spg');
  const shown = !v.tank.ai || app.spgWithTx;
  el.hidden = !shown;
  // The caption above the computer makes room for the gauge, which must not hide its text.
  $('device-caption').classList.toggle('with-spg', shown);
  if (!shown) return;
  setHtml($('spg-dial'), renderGauge(v.tank.pressure, SPG_RED_ZONE, t('spg')));
}

/** Last HTML written to each element: rewriting identical markup still costs a style and layout pass. */
const written = new WeakMap<Element, string>();

/** Sets `el`'s content only when it changed; returns whether it did. */
function setHtml(el: Element, html: string): boolean {
  if (written.get(el) === html) return false;
  written.set(el, html);
  el.innerHTML = html;
  return true;
}

/** `full`: also re-renders the controls (settings panel, buttons' state). */
/** Settings of the active computer at the last refresh (see syncOwnSettings). */
let shownSettings: { computer: unknown; json: string } | null = null;

/**
 * A computer may change one of its own settings without a button press (the Mares Quad Ci going back to its
 * E-Z screen after 5 s on a graphic screen): the settings panel then shows it, and it is saved, as for a
 * change made with its buttons (device.ts, act()).
 */
function syncOwnSettings(): void {
  const json = JSON.stringify(app.active.settings);
  const changed = shownSettings !== null && shownSettings.computer === app.active && shownSettings.json !== json;
  shownSettings = { computer: app.active, json };
  if (!changed) return;
  savePrefs();
  renderControls();
}

export function refresh(full = false): void {
  const v = app.active.compute(session);
  session.reportedCeiling = v.ceiling;
  // The computers only set innerHTML: render into a stand-in, then touch the page only on change.
  const out = { innerHTML: '' };
  app.active.render(out as HTMLElement, v, session, lang());
  const device = $('device');
  if (full) written.delete(device);
  if (setHtml(device, out.innerHTML)) fitDevice();
  syncOwnSettings();
  decorateButtons();
  updateAlertSounds(v);
  renderSpg(v);

  // Alarms under the device
  setHtml($('device-alarms'), v.alarms
    .map((a) => {
      const sev = alarmSeverity(a);
      const icon = sev === 'crit' ? '⛔' : '⚠';
      return `<span class="alarm ${sev}" data-alarm="${a}">${icon} ${t(a as I18nKey)}</span>`;
    })
    .join(''));
  if (!app.replaying) updateAlertHelp(v, out.innerHTML); // a replay does not explain nor record alerts again
  trackRecap(v);
  watchSheet(v.alarms);

  // Every computer is computed only while the comparison is on screen.
  if (paneShown('compare')) renderCompare(computers.map((c) => [c, c === app.active ? v : c.compute(session)] as const));

  // Scene overlays
  scene.ceiling = v.inDive ? v.ceiling : 0;
  scene.safetyBand = v.inDive && (v.safety.state === 'pending' || v.safety.state === 'active') && !v.inDeco;
  scene.stopDepth = v.stopDepth;
  const scene3d = app.scene3d;
  if (scene3d) {
    scene3d.ceiling = scene.ceiling;
    scene3d.safetyBand = scene.safetyBand;
    scene3d.stopDepth = scene.stopDepth;
    scene3d.paused = app.paused || !!session.emergency;
  }

  renderRescue();
  renderMn90();
  updateBoat();
  updateExercise(v);

  // HUD
  $('hud-clock').textContent = `${t('simClock')} ${fmtClock(session.clock)}`;
  $('hud-state').textContent = session.inDive
    ? `${t('diving')} · ${depthLabel(session.depth)} · ${session.ascentRate > 0.5 ? '↑' : session.ascentRate < -0.5 ? '↓' : '·'} ${rateLabel(Math.abs(session.ascentRate))}${
      session.control === 'rate'
        ? ` · ${t('rateCmd')} ${session.commandRate < 0 ? '↑' : session.commandRate > 0 ? '↓' : ''} ${rateLabel(Math.abs(session.commandRate))}`
        : Math.abs(session.targetDepth - session.depth) > 0.3
          ? ` · ${t('rateTarget')} ${depthLabel(session.targetDepth)} ${session.targetDepth < session.depth ? `↑ ${rateLabel(session.currentAscentSpeed())}` : `↓ ${rateLabel(session.descentSpeed)}`}`
          : ''}`
    : `${t('atSurface')}${session.surfaceInterval !== null ? ` · ${t('surfaceSince')} ${hmm(session.surfaceInterval / 60)}` : ''}`;

  // Charts
  // A replay shows the whole dive, with a cursor at the moment shown.
  const replayed = replayRecord();
  const samples = replayed
    ? replayed.entry.profile
    : session.inDive
      ? [...session.profile, { t: session.diveTime, depth: session.depth, ceiling: v.ceiling }]
      : (shownRecord()?.entry.profile ?? []);
  updateReplayBar();
  updateScriptBar();
  profileChart.unit = depthUnit();
  profileChart.markers = alertMarkers(depthVal);
  const shown = samples.map((p) => ({ t: p.t, depth: depthVal(p.depth), ceiling: depthVal(p.ceiling) }));
  if ($('profile').clientWidth > 0) profileChart.draw(shown);
  if (paneShown('tissues')) renderTissues(v);
  if (full) renderControls();
}
