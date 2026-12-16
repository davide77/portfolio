import { PROFILE } from "./profile";

/**
 * Line under H1. Positioning, not a client list: the hero is about the
 * work I own, not the brands I passed through. Clients still appear lower down
 * in the brands marquee (section 02) as proof.
 */
export const HERO_BRAND_BAND = "Building digital products from idea to launch";

export const HERO_DISPLAY = {
  eyebrow: PROFILE.eyebrow,
  /** Word-level hero line; "briefs" is emphasised in JSX */
  words: ["Twenty", "years", "turning", "hard", "briefs", "into", "products", "people", "use."] as const,
  emphasisWord: "briefs",
  brandBand: HERO_BRAND_BAND,
  verticalEdge: "LONDON, SINCE 2006",
} as const;

export const SCROLL_BADGE = {
  label: "Scroll down, scroll down, ",
  rotationDurationSec: 18,
  fadeScrollVh: 0.3,
} as const;
