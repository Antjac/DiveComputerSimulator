// Shared application state: the diver's session, the computers, and what the interface shows.
import { createComputers, DEFAULT_COMPUTER, type DiveComputer } from '../computers';
import { Mn90Tracker } from '../engine/mn90';
import { DiveSession } from '../engine/session';
import type { Environment, Scene3D } from '../ui/scene3d';

export const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
export const q = (sel: string) => document.querySelector(sel);

export const session = new DiveSession();
export const computers = createComputers();
/** The diver's dives placed in the MN90 tables (dialog of app/mn90.ts). */
export const mn90 = new Mn90Tracker();

/** Phones (same query as style.css): the tabs sit in a bottom bar and open a sheet over the water column. */
export const compactMq = window.matchMedia('(max-width: 640px), (max-height: 500px) and (orientation: landscape)');

export const app = {
  /** Sizes of the resizable panes (app/panes.ts), px; absent: the default size. */
  panes: {} as { scene?: number; side?: number; profile?: number },
  /** Computer shown (and whose settings are edited). */
  active: (computers.find((c) => c.id === DEFAULT_COMPUTER) ?? computers[0]) as DiveComputer,
  /** Simulated seconds per real second. */
  speed: 1,
  paused: false,
  view: '2d' as '2d' | '3d',
  env: 'reef' as Environment,
  tankId: '12-200',
  /** Stage tank of the decompression gases. */
  stageId: '7-200',
  /** Oxygen % of the decompression gases carried (none: single gas). */
  decoO2: [] as number[],
  /** Logbook dive (app/diveStore.ts record id) whose profile is drawn at the surface (null: none). */
  selectedDive: null as string | null,
  /** The dive recap opens by itself when a dive is closed (app/recap.ts). */
  recapAuto: true,
  /** A closed dive is being replayed (app/replay.ts): the session and the computers show it, the diver cannot be steered. */
  replaying: false,
  activeTab: 'settings',
  /** Phones: the sheet is closed at start. */
  sheetOpen: !compactMq.matches,
  /** Phones: the user enlarged the sheet over the computer (app/tabs.ts). */
  sheetBig: false,
  /** 3D view, loaded on first use. */
  scene3d: null as Scene3D | null,
  /** Alarm sounds of the computers (off until the user turns them on). */
  sound: false,
  /** Tooltips of the computer's buttons on mouse hover (on unless the user turns them off). */
  tips: true,
  /** Analog pressure gauge also shown with a transmitter (a backup gauge on the regulator). */
  spgWithTx: false,
  /** Alert explanations (app/alertHelp.ts): off, bubble, or bubble + pause on serious alerts. */
  alertHelp: 'bubble' as 'off' | 'bubble' | 'pause',
  /** Alarms the user asked not to explain again. */
  alertHelpMuted: [] as string[],
};

// Active computer's ascent profile for target depth ascents (e.g. Azoth Odyssey VR then 6 m/min).
session.ascentProfile = (depth, target) => app.active.plannedAscentSpeed(depth, target, session);
