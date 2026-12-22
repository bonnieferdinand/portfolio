export type ShapeKind = "pill" | "hook" | "wave" | "swoosh" | "octagon" | "nut" | "square" | "ball" | "rhomb" | "hill" | "bar";
export type Tone = "crimson" | "peach";

export interface StageShape {
  kind: ShapeKind;
  tone?: Tone;
  /** Left, top and width in percent of the stage. */
  at: [number, number, number];
  rotate?: number;
  depth: number;
}

export interface Stage {
  /** File name in src/icons. */
  icon: string;
  shapes: StageShape[];
  /** Stands and cropped devices sit on the bottom edge instead of floating in the middle. */
  ground?: boolean;
}

// Each project keeps the shape family it had in the original portfolio deck.
export const stages: Record<string, Stage> = {
  pmo: {
    icon: "briefcase",
    shapes: [
      { kind: "pill", at: [50, -14, 27], depth: 0.35 },
      { kind: "pill", at: [58, 58, 25], depth: 0.6 },
      { kind: "ball", at: [84, 14, 8], depth: 1 },
    ],
  },
  simlog: {
    icon: "delivery-truck",
    shapes: [
      { kind: "hook", at: [-9, 34, 48], depth: 0.4 },
      { kind: "hook", at: [77, 2, 20], rotate: 25, depth: 0.9 },
    ],
  },
  "ppdb-telkom-schools": {
    icon: "school",
    shapes: [
      { kind: "ball", at: [58, 2, 38], depth: 0.35 },
      { kind: "rhomb", at: [7, 12, 16], depth: 0.9 },
      { kind: "bar", at: [-6, 84, 46], depth: 0.5 },
    ],
  },
  digits: {
    icon: "school",
    shapes: [
      { kind: "hill", at: [48, 46, 66], depth: 0.35 },
      { kind: "ball", at: [6, 10, 11], depth: 0.9 },
      { kind: "ball", at: [2, 27, 5], depth: 1.2 },
    ],
  },
  "website-ypt": {
    icon: "office-building",
    shapes: [
      { kind: "ball", at: [-10, 46, 44], depth: 0.35 },
      { kind: "rhomb", at: [80, 66, 18], depth: 0.9 },
    ],
  },
  "dashboard-education": {
    icon: "desktop-computer",
    shapes: [
      { kind: "wave", at: [-10, 48, 78], depth: 0.35 },
      { kind: "square", at: [74, 12, 12], rotate: 12, depth: 0.9 },
    ],
  },
  "simkug-ts": {
    icon: "money-bag",
    shapes: [
      { kind: "hook", at: [48, -8, 56], rotate: 160, depth: 0.35 },
      { kind: "hook", at: [4, 60, 24], depth: 0.8 },
    ],
  },
  "billing-collection": {
    icon: "money-with-wings",
    ground: true,
    shapes: [{ kind: "swoosh", at: [-4, 2, 112], rotate: -6, depth: 0.35 }],
  },
  digiup: {
    icon: "books",
    shapes: [
      { kind: "octagon", at: [48, -10, 48], depth: 0.35 },
      { kind: "nut", at: [4, 56, 20], depth: 0.8 },
    ],
  },
  beebit: {
    icon: "honeybee",
    shapes: [
      { kind: "wave", at: [32, 8, 78], rotate: 14, depth: 0.35 },
      { kind: "square", at: [8, 70, 13], rotate: -10, depth: 0.9 },
    ],
  },
  "design-systems": {
    icon: "artist-palette",
    shapes: [
      { kind: "rhomb", at: [66, -12, 38], depth: 0.35 },
      { kind: "square", at: [2, 70, 14], rotate: 14, depth: 0.8 },
    ],
  },
  spocial: {
    icon: "basketball",
    shapes: [
      { kind: "hook", at: [54, -6, 46], rotate: 30, depth: 0.35 },
      { kind: "hook", at: [-4, 58, 32], depth: 0.7 },
    ],
  },
  cetus: { icon: "receipt", shapes: [{ kind: "rhomb", at: [22, 4, 56], depth: 0.35 }] },
  ceteer: {
    icon: "police-car",
    shapes: [
      { kind: "octagon", at: [6, -6, 54], depth: 0.35 },
      { kind: "nut", at: [76, 66, 18], depth: 0.9 },
    ],
  },
  atoor: {
    icon: "calendar",
    shapes: [
      { kind: "pill", at: [10, -10, 28], rotate: 20, depth: 0.35 },
      { kind: "pill", at: [70, 44, 26], rotate: 20, depth: 0.6 },
    ],
  },
  noto: {
    icon: "bar-chart",
    shapes: [
      { kind: "ball", at: [60, 40, 48], depth: 0.35 },
      { kind: "rhomb", at: [2, 6, 18], depth: 0.8 },
    ],
  },
  phili: {
    icon: "game-die",
    shapes: [
      { kind: "octagon", at: [40, 14, 58], depth: 0.35 },
      { kind: "nut", at: [10, 12, 20], depth: 0.8 },
    ],
  },
};
