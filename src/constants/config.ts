/** Runtime config and third-party placeholders. Swap values per environment. */

export const PLAUSIBLE_DOMAIN = "domenghini.com";

export const CV_PDF_PATH = "/cv/davide-domenghini-cv.pdf";

export const CONTACT_RATE_LIMIT = {
  windowMs: 60_000,
  maxRequests: 5,
} as const;

export const LOADER_STORAGE_KEY = "dd-portfolio-loader-v2";

/**
 * Intro sequence (the brand splash shown once per tab session before the
 * home hero). All timings live here - the component reads, never hard-codes.
 */
export const INTRO = {
  /** ms for the progress meter to fill 0 -> 100. */
  loadDurationMs: 800,
  /** ms to hold at 100 before the curtain lifts. */
  dwellAfterFullMs: 120,
  /** seconds for the slide-up reveal (framer-motion). */
  exitSeconds: 0.7,
  /** per-letter stagger for the monogram mask reveal, in seconds. */
  letterStagger: 0.08,
  /** label on the skip control. */
  skipLabel: "Skip",
} as const;

/**
 * Footer wash: how close to the bottom of the page, in viewport heights, the
 * theme flips from ink to cream. It is a timed flip, not a scroll-linked
 * blend, so the page never rests on a grey mid-tone nobody can read.
 */
export const FOOTER_WASH_TRIGGER_VH = 0.2;

/**
 * Sticky nav auto-hide. Always shown above `revealTopPx` (hero in view).
 * Below it, the scroll has to travel `directionThresholdPx` in one
 * direction before the bar hides or returns, so smooth-scroll tails and
 * trackpad jitter do not make it flicker.
 */
export const NAV_AUTOHIDE = {
  revealTopPx: 80,
  directionThresholdPx: 10,
} as const;
