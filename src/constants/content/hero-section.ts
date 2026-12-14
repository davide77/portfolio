import { PROFILE } from "./profile";

/**
 * Mono line under H1. Positioning, not a client list: the hero is about the
 * work I own, not the brands I passed through. Clients still appear lower down
 * in the brands marquee (section 02) as proof.
 */
export const HERO_BRAND_BAND = "BUILDING DIGITAL PRODUCTS FROM IDEA TO LAUNCH";

export const HERO_DISPLAY = {
  eyebrow: PROFILE.eyebrow,
  /** Word-level hero line; "briefs" is emphasised in JSX */
  words: ["Twenty", "years", "turning", "hard", "briefs", "into", "products", "people", "use."] as const,
  emphasisWord: "briefs",
  brandBand: HERO_BRAND_BAND,
  verticalEdge: "LONDON, SINCE 2006",
} as const;

export const SCROLL_BADGE = {
  label: "SCROLL DOWN, SCROLL DOWN, ",
  rotationDurationSec: 18,
  fadeScrollVh: 0.3,
} as const;
