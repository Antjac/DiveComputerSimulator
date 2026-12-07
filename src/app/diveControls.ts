// Driving the dive: vertical speed, 2D / 3D view, time speed, pause, surface interval, reset,
// keyboard shortcuts.
import { t } from '../i18n';
import { HAND_SIGNS } from '../ui/handSigns';
import type { Environment } from '../ui/scene3d';
import { renderLog } from './logbook';
import { advance } from './loop';
import { SPEEDS } from './options';
import { savePrefs } from './prefs';
import { refresh } from './render';
import { resumeFromReplay, startLiveReplay } from './replay';
import { renderControls } from './settings';
import { $, app, compactMq, computers, mn90, session } from './state';

let hintShown = false;
let hintTimer = 0;

/** Phones: how long the 3D view's hint stays over the small water column. */
const HINT_MS = 6000;

/** 2D water column / 3D view. Three.js is only loaded when the 3D view is first shown. */
export async function setView(v: '2d' | '3d'): Promise<void> {
  if (v === '3d' && !app.scene3d) {
    try {
      const { Scene3D } = await import('../ui/scene3d');
      const scene3d = (app.scene3d = new Scene3D($<HTMLCanvasElement>('scene3d'), session));
      scene3d.environment = app.env;
      scene3d.onInteract = () => {
        hintShown = true;
        $('scene-hint').hidden = true;
      };
    } catch (err) {
      console.warn(err);
      $('hud-state').textContent = t('view3dError');
      v = '2d';
    }
  }
  app.view = v;
  $('scene').hidden = v === '3d';
  $('scene3d').hidden = v === '2d';
  $('env-select').hidden = v === '2d';
  // Touch screens: a short hint without the mouse actions, which goes by itself.
  const hint = $('scene-hint');
  hint.dataset.i18n = compactMq.matches ? 'hint3dTouch' : 'hint3d';
  hint.textContent = t(compactMq.matches ? 'hint3dTouch' : 'hint3d');
  hint.hidden = v === '2d' || hintShown;
  window.clearTimeout(hintTimer);
  if (compactMq.matches && !hint.hidden) {
    hintTimer = window.setTimeout(() => {
      hintShown = true;
      hint.hidden = true;
    }, HINT_MS);
  }
  $('turn-ctl').hidden = v === '2d';
  // Only the 3D view has a seabed under the diver.
  if (v === '2d') session.seabed = Infinity;
  savePrefs();
  renderControls();
}

/** Full reset: fresh tissues, computers unlocked (the logbook saved in the browser stays). */
export function resetAll(): void {
  if (app.replaying) return;
  session.reset();
  mn90.reset();
  for (const c of computers) {
    c.locked = false;
    c.onDiveStart(session);
  }
  app.selectedDive = null;
  renderLog();
  renderControls();
  refresh(true);
}

export function setupDiveControls(): void {
  // Buttons drawn with the diving hand signals: ascend, hold this level, descend.
  document.querySelectorAll<HTMLButtonElement>('[data-sign]').forEach((b) => (b.innerHTML = HAND_SIGNS[b.dataset.sign as keyof typeof HAND_SIGNS]));
  // Vertical speed controls: each step changes the speed by 1 m/min (▲ = faster up / slower down).
  // Keeping a button pressed repeats the step.
  // Pressed look set by hand: touch screens do not always show :active.
  let rateRepeat = 0;
  const stopRateRepeat = () => {
    window.clearTimeout(rateRepeat);
    document.querySelectorAll('.scene-ctl .pressed').forEach((x) => x.classList.remove('pressed'));
  };
  document.querySelectorAll<HTMLButtonElement>('[data-move]').forEach((b) => {
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      // Keeps receiving the pointer when the finger slides a little off the button.
      b.setPointerCapture(e.pointerId);
      const step = Number(b.dataset.move);
      const repeat = (delay: number) => {
        session.nudgeRate(step);
        rateRepeat = window.setTimeout(() => repeat(120), delay);
      };
      stopRateRepeat();
      b.classList.add('pressed');
      repeat(400);
    });
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, stopRateRepeat);
  });
  // On press, like ▲ and ▼ (click kept for the keyboard).
  const stopBtn = document.querySelector<HTMLButtonElement>('[data-stop]')!;
  stopBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    session.setRate(0);
  });
  stopBtn.addEventListener('click', () => session.setRate(0));
  document.querySelectorAll<HTMLButtonElement>('[data-turn]').forEach((b) =>
    b.addEventListener('click', () => app.scene3d?.steer(Number(b.dataset.turn), Math.PI / 4)),
  );

  document.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((b) =>
    b.addEventListener('click', () => void setView(b.dataset.view as '2d' | '3d')),
  );

  $('env-select').addEventListener('change', (e) => {
    app.env = (e.target as HTMLSelectElement).value as Environment;
    if (app.scene3d) app.scene3d.environment = app.env;
    savePrefs();
  });

  $('speed-group').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-speed]');
    if (!b) return;
    app.speed = Number(b.dataset.speed);
    renderControls();
  });

  $('speed-select').addEventListener('change', (e) => {
    app.speed = Number((e.target as HTMLSelectElement).value);
    renderControls();
  });

  $('btn-pause').addEventListener('click', () => {
    if (resumeFromReplay()) return; // the replay of the dive in progress: the dive resumes
    app.paused = !app.paused;
    renderControls();
    if (app.paused) startLiveReplay(); // paused in the water: the dive can be replayed
  });

  $('btn-skip').addEventListener('click', () => {
    if (session.inDive || app.replaying) return;
    advance(3600, 5);
    refresh(true);
  });

  $('btn-reset').addEventListener('click', resetAll);

  window.addEventListener('keydown', (e) => {
    if ((e.target as HTMLElement).tagName === 'SELECT') return;
    if (e.key === 'ArrowDown') session.nudgeRate(1);
    else if (e.key === 'ArrowUp') session.nudgeRate(-1);
    else if (e.key === '0' || e.key === 'Enter') session.setRate(0);
    else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && app.view === '3d' && app.scene3d) app.scene3d.steer(e.key === 'ArrowLeft' ? -1 : 1);
    else if (e.key === ' ') {
      if (session.emergency) return;
      if (resumeFromReplay()) return;
      app.paused = !app.paused;
      renderControls();
      if (app.paused) startLiveReplay();
    } else if (e.key === '+' || e.key === '=' || e.key === '-') {
      const i = SPEEDS.indexOf(app.speed) + (e.key === '-' ? -1 : 1);
      app.speed = SPEEDS[Math.max(0, Math.min(SPEEDS.length - 1, i))];
      renderControls();
    } else return;
    e.preventDefault();
  });
}
