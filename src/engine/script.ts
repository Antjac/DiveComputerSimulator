// Imposed profile: the diver follows recorded samples (an imported dive, app/subsurface.ts) instead of
// the commands given. Everything is a function of the session clock, so the replay can go back and forth.
import { SURFACE_PRESSURE, depthToPressure, type Gas } from './buhlmann';
import type { Tank } from './session';

/** [session clock (s), value], in time order. */
export type Series = [number, number][];

export interface ScriptedDive {
  /** Depth (m); the first and last points are at the surface. */
  depth: Series;
  /** Gases carried: the main tank first. */
  gases: Gas[];
  tank: Tank;
  /** Gas breathed from each time on (index in `gases`). */
  switches: Series;
  /** Recorded main tank pressure (bar) and water temperature (°C), when the file has them. */
  pressure: Series;
  temperature: Series;
  /**
   * A drawn profile dived live (app/drawProfile.ts): only the depth is imposed, the diver keeps their own
   * gases, tank and breathing rate (and can switch gases with the computer's buttons).
   */
  ownGear?: boolean;
  /** Session clock from which the profile is no longer followed: the diver took back control. */
  until?: number;
}

/** Index of the last point at or before `t` (-1: before the first). */
function indexAt(s: Series, t: number): number {
  let lo = 0;
  let hi = s.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (s[mid][0] <= t) lo = mid + 1;
    else hi = mid;
  }
  return lo - 1;
}

/** Linear interpolation, holding the first and last values outside the series. */
export function valueAt(s: Series, t: number): number | undefined {
  if (!s.length) return undefined;
  const i = indexAt(s, t);
  if (i < 0) return s[0][1];
  if (i === s.length - 1) return s[i][1];
  const [t0, v0] = s[i];
  const [t1, v1] = s[i + 1];
  return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
}

/** Span the breathing rate is measured on (s), and the time left out at the start of the dive (s). */
const RMV_SPAN = 120;
const RMV_SKIP = 60;

/**
 * Surface breathing rate (L/min) over the last RMV_SPAN of recorded pressure, null when there is not
 * enough of it. No manual gives the span: 2 min is the closest fit to the RBT recorded by a Scubapro G2
 * on one diver's 27 dives (median gap +1 min; −3 min with a fixed 20 L/min).
 */
export function rmvAt(d: ScriptedDive, t: number): number | null {
  const p = d.pressure;
  // At the start of the dive, the first value that can be measured.
  t = Math.max(t, d.depth[0][0] + RMV_SKIP + 30);
  if (!p.length || t > p[p.length - 1][0]) return null;
  const from = Math.max(d.depth[0][0] + RMV_SKIP, p[0][0], t - RMV_SPAN);
  if (t - from < 30) return null;
  let atmMinutes = 0;
  for (let x = from; x < t; x += 4) atmMinutes += (depthToPressure(valueAt(d.depth, x) ?? 0) / SURFACE_PRESSURE) * (Math.min(4, t - x) / 60);
  const litres = (valueAt(p, from)! - valueAt(p, t)!) * d.tank.volume;
  return Math.max(5, litres / atmMinutes);
}

export function breathedAt(d: ScriptedDive, t: number): number {
  return d.switches[indexAt(d.switches, t)]?.[1] ?? 0;
}

/** Whether the profile still leads the diver at `t` (not after the diver took back control). */
export function followedAt(dives: readonly ScriptedDive[] | null, t: number): boolean {
  return !!dives?.length && t < (dives[dives.length - 1].until ?? Infinity);
}

/** The dive going on at `t`, or else the last one before it (the first, before them all). */
export function diveAt(dives: readonly ScriptedDive[], t: number): ScriptedDive {
  let found = dives[0];
  for (const d of dives) if (d.depth[0][0] <= t) found = d;
  return found;
}
