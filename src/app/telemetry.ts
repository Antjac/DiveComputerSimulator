// Anonymous audience measurement (GoatCounter): one page view per load, no cookie, no identifier, no
// script loaded from a third party. Opt-out: the checkbox in the About dialog (key divesim.telemetry).
// Never called from src/engine or src/computers (the npm scripts import them).
import { $ } from './state';

/** GoatCounter site code (`<code>.goatcounter.com`). Empty = measurement off. */
const GOATCOUNTER_CODE = 'divecomputersim';
const KEY = 'divesim.telemetry';

function enabled(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
}

const PENDING = 'divesim.telemetry.pending';

function setPending(on: boolean): void {
  try {
    if (on) localStorage.setItem(PENDING, '1');
    else localStorage.removeItem(PENDING);
  } catch {
    /* storage unavailable: the view is simply lost */
  }
}

/**
 * Sends one page view. Offline (or on failure) the view is kept as pending and sent at the next load
 * with a network or on the `online` event: all the offline openings in between count as one view,
 * GoatCounter cannot back-date a hit without an API key.
 */
function sendPageView(): void {
  if (!import.meta.env.PROD || !GOATCOUNTER_CODE || !enabled()) return;
  if (navigator.doNotTrack === '1') return;
  if (!navigator.onLine) {
    setPending(true);
    return;
  }
  const q = new URLSearchParams({
    p: location.pathname,
    t: document.title,
    r: document.referrer,
    s: `${screen.width},${screen.height},${window.devicePixelRatio || 1}`,
  });
  // An image request needs no CORS and fails silently.
  const img = new Image();
  img.onload = () => setPending(false);
  img.onerror = () => setPending(true);
  img.src = `https://${GOATCOUNTER_CODE}.goatcounter.com/count?${q}`;
}

function hasPending(): boolean {
  try {
    return localStorage.getItem(PENDING) === '1';
  } catch {
    return false;
  }
}

export function setupTelemetry(): void {
  const box = $<HTMLInputElement>('telemetry-toggle');
  box.checked = enabled();
  box.addEventListener('change', () => {
    try {
      localStorage.setItem(KEY, box.checked ? 'on' : 'off');
    } catch {
      /* storage unavailable: the choice only lasts for this page */
    }
  });
  sendPageView();
  // Back online: send the view kept while offline (never a second one if nothing is pending).
  window.addEventListener('online', () => {
    if (hasPending()) sendPageView();
  });
}
