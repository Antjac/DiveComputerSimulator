// Line icons of the interface buttons (24 × 24, drawn in the button's text colour). Elements with a
// data-icon attribute in index.html get theirs at start (fillIcons).
const PATHS = {
  /** Arrow down into a tray: save to a file. */
  download: '<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M4 17v3h16v-3"/>',
  /** Arrow up out of a tray: load a file. */
  upload: '<path d="M12 15V4"/><path d="m7 9 5-5 5 5"/><path d="M4 17v3h16v-3"/>',
  /** Sheet with lines: a report (the dive recap). */
  recap: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 12h7M9 16h7"/>',
  /** Anticlockwise arrow around a play triangle: replay a dive. */
  /** A dive profile drawn through points: draw a profile. */
  profile: '<path d="M3 5h3l4 9h6l2-4h3"/><circle cx="10" cy="14" r="1.6"/><circle cx="16" cy="14" r="1.6"/>',
  replay: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M10 9v6l5-3z"/>',
  /** Printer. */
  print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  /** Bin: erase. */
  trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',
  /** Chevrons: enlarge or shrink the phone sheet (it grows upwards). */
  chevronUp: '<path d="m6 15 6-6 6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="M7 7l10 10M17 7 7 17"/>',
  /** Corners pointing out or in: enlarge or shrink the water view. */
  expand: '<path d="M9 4H4v5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  collapse: '<path d="M4 9h5V4M20 9h-5V4M15 20v-5h5M9 20v-5H4"/>',
};

export type IconName = keyof typeof PATHS;

export function icon(name: IconName): string {
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;
}

export function fillIcons(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => {
    if (el.dataset.icon! in PATHS) el.innerHTML = icon(el.dataset.icon as IconName);
  });
}
