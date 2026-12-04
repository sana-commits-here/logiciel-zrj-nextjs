/** How long the logo curtain (first visit and every refresh) runs before it has lifted. */
export const PRELOADER_MS = 1900;

let end = -1;

/** Seconds until the preloader has lifted (0 if it isn't showing). Entrance animations wait this long. */
export function introRemaining() {
  if (typeof document === 'undefined') return 0;
  if (end < 0) end = document.documentElement.classList.contains('show-preloader') ? performance.now() + PRELOADER_MS : 0;
  return Math.max(0, (end - performance.now()) / 1000);
}
