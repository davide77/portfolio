/**
 * Selected work on the home page: four full-screen scenes plus a type index.
 *
 * Website captures are not photographs: shrunk into a card they turn to grey
 * noise, and on plain black they all look the same. So each lead project fills
 * the screen with its client's own colour, with the capture sharp on top. The
 * window behaves the way that product behaves.
 * Projects without a strong capture are set as type in the index.
 *
 * Titles, roles, body copy and hrefs come from WORK_BENTO_TILES.
 *
 * `field` colours belong to the clients, not to us. This file is the only
 * place they may appear (brand.md, "Client colour fields").
 */
import { WORK_BENTO_TILES, type WorkBentoTile } from "@/constants/content/work-bento";

export type StageFrame = {
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Field colour while this frame is up. Defaults to the stage field. */
  field?: string;
  /**
   * The photographic part of the capture, enlarged behind the window. `x` and
   * `y` are its centre as fractions. Only for photography: enlarged interface
   * text is clutter, so those scenes stay solid colour.
   */
  backdrop?: { x: number; y: number; scale: number };
};

export type WorkStageView =
  /** A journey: pinned on desktop, scrolling walks through the steps. */
  | { kind: "journey"; controlsLabel: string; frames: readonly StageFrame[] }
  /** A family of sites: the visitor switches between them. */
  | { kind: "switch"; controlsLabel: string; frames: readonly StageFrame[] }
  /** A long page: pans as the section moves through the viewport. */
  | { kind: "page"; frame: StageFrame; from: number; to: number }
  /** Phone screens side by side; on a phone, one at a time. */
  | { kind: "phones"; controlsLabel: string; screens: readonly string[]; frame: StageFrame };

export type WorkStage = {
  tile: WorkBentoTile;
  view: WorkStageView;
  /** The client's colour, filling the screen. */
  field: string;
  /** Is the field dark (cream type) or light (ink type)? */
  tone: "dark" | "light";
  thumb: string;
  /** How long the scene holds before the next wipes in, in screen heights. */
  hold: number;
};

export const WORK_STAGES_SECTION = {
  indexTitle: "More projects",
  stripLabel: "Selected projects",
} as const;

function tile(slug: string): WorkBentoTile {
  const match = WORK_BENTO_TILES.find((t) => t.slug === slug);
  if (!match) throw new Error(`No work tile for slug "${slug}"`);
  return match;
}

const IMAGES = "/images/projects";

const blume = (label: string, file: string, width: number, height: number): StageFrame => ({
  label,
  src: `${IMAGES}/liberty-blume/${file}.png`,
  alt: `Liberty Blume lending journey, ${label.toLowerCase()} step`,
  width,
  height,
});

const brand = (
  label: string,
  file: string,
  field: string,
  backdrop: StageFrame["backdrop"],
): StageFrame => ({
  label,
  src: `${IMAGES}/estee-lauder-emea/${file}.jpg`,
  alt: `${label} UK storefront homepage`,
  width: 1440,
  height: 900,
  field,
  backdrop,
});

export const WORK_STAGES: readonly WorkStage[] = [
  {
    tile: tile("liberty-blume"),
    field: "#00625f",
    tone: "dark",
    thumb: `${IMAGES}/liberty-blume/completion.png`,
    hold: 1.1,
    view: {
      kind: "journey",
      controlsLabel: "Steps in the lending journey",
      frames: [
        blume("Address", "address-details", 1200, 2710),
        blume("Employment", "employment", 1200, 2489),
        blume("Bank", "bank-details", 1200, 1827),
        blume("Affordability", "affordability", 1200, 3551),
        blume("Soft search", "soft-search", 1200, 1548),
        blume("Offer", "review-offer", 1200, 1823),
        blume("Agreement", "agreement", 1189, 2639),
        blume("Deposit", "deposit-payment", 1189, 1263),
        blume("Completion", "completion", 1200, 2179),
      ],
    },
  },
  {
    tile: tile("striver-football"),
    field: "#4d3045",
    tone: "dark",
    thumb: `${IMAGES}/striver-football.jpg`,
    hold: 0.7,
    view: {
      kind: "page",
      frame: {
        label: "Homepage",
        src: `${IMAGES}/striver-football-full.jpg`,
        alt: "Striver.Football homepage: breaking news, latest stories and mentors",
        width: 1440,
        height: 4799,
      },
      // Fractions of the capture's height. Starts below the cookie banner
      // that is baked into the top of this capture, at the photo-led stories.
      from: 0.316,
      to: 0.515,
    },
  },
  {
    tile: tile("estee-lauder-emea"),
    field: "#0b566b",
    tone: "dark",
    thumb: `${IMAGES}/estee-lauder-emea/la-mer.jpg`,
    hold: 1.1,
    view: {
      kind: "switch",
      controlsLabel: "Brand storefronts",
      frames: [
        brand("La Mer", "la-mer", "#0b566b", { x: 0.75, y: 0.55, scale: 2 }),
        brand("Clinique", "clinique", "#2c6352", { x: 0.62, y: 0.48, scale: 3.2 }),
        brand("MAC", "mac", "#98332f", { x: 0.65, y: 0.45, scale: 2.6 }),
        brand("Jo Malone London", "jo-malone-london", "#6b1a2a", { x: 0.62, y: 0.6, scale: 2.4 }),
        brand("Tom Ford Beauty", "tom-ford-beauty", "#34363d", { x: 0.5, y: 0.45, scale: 2.6 }),
        brand("Bobbi Brown", "bobbi-brown", "#8a2a4b", { x: 0.7, y: 0.42, scale: 2.6 }),
        brand("Origins", "origins", "#43651a", { x: 0.845, y: 0.45, scale: 3.2 }),
      ],
    },
  },
  {
    tile: tile("gafferboard"),
    field: "#f2d106",
    tone: "light",
    thumb: `${IMAGES}/gafferboard/cover.jpg`,
    hold: 0.4,
    view: {
      kind: "phones",
      controlsLabel: "Matchday steps",
      screens: ["Pick", "Match", "Full time"],
      frame: {
        label: "Matchday",
        src: `${IMAGES}/gafferboard/matchday-steps.jpg`,
        alt: "Three Gafferboard phone screens: picking a 4-3-3, the live match clock, and the full-time result",
        width: 2024,
        height: 1426,
      },
    },
  },
];

const STAGED = new Set(WORK_STAGES.map((stage) => stage.tile.slug));

/** Every other project, set as type. Nothing from the grid is dropped. */
export const WORK_INDEX: readonly WorkBentoTile[] = WORK_BENTO_TILES.filter(
  (t) => !STAGED.has(t.slug),
);
