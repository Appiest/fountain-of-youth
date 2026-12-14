export type TeamMember = "Alene" | "Christine" | "Sara" | "Sam" | "Brendan";

/** The three grounds of the final label: the turquoise glaze, the cream of the oval and the navy of the frame. */
export type Ground = "glaze" | "cream" | "navy";

export type Asset = {
  /** Path under /public. While it is null the beat shows its stand-in. */
  src: string | null;
  needs: string;
  from: TeamMember;
  alt: string;
  /** The file at src is a temporary stand-in for the final file. */
  standIn?: boolean;
  credit?: string;
};

export type VideoAsset = Asset & { src: string; seconds: number; hasSound: boolean };

export type Legend = { name: string; art: Asset };

export type Clipping = { marked: string; after: string; paper: string; date: string };

export type Persona = { name: string; age: number; home: string; photo: Asset };

/** A persona, the places where the campaign reaches that person, and the print ad that runs there. */
export type Reach = { persona: Persona; places: string[]; ad: Asset };

/** `grows` is the step at which the speaker names the place and its label grows. Null for a place that nobody names. */
export type MapPin = { name: string; lon: number; lat: number; grows: number | null; labelSide: "left" | "right" | "above" | "below" };

/** One step of a vessel scene. The first vessel stays in its position, and the others stand beside it. */
export type VesselShot = { words: string | null; vessels: Asset[] };

/**
 * A plant that stands in the vessel. `height` is the height of the picture as a share of the height of the vessel.
 * `sunk` is the share of the picture that is inside the vessel, below its rim.
 */
export type Planting = { art: Asset; height: number; sunk: number };

/** One step of a scene that shows the vessel as a vase or a planter. */
export type PlantedShot = { words: string; planting: Planting | null };

/** on: the oval is on the label. lifted: one edge is up. off: the oval is beside the label. drawn: a child's drawing is in its place. */
export type StickerPose = "on" | "lifted" | "off" | "drawn";

/** One step of a sticker scene. `editions` is the number of labels on the screen. */
export type StickerStep = { words: string; pose: StickerPose; editions: number };

/**
 * A scene keeps one layout, and each beat of the scene changes one part of it.
 * Where a visual has a list of steps, the list has one entry for each beat.
 */
export type Visual =
  | { kind: "words"; steps: string[] }
  | { kind: "legend"; legends: Legend[] }
  | { kind: "legends"; legends: Legend[]; counts: number[] }
  | { kind: "headline"; clipping: Clipping }
  | { kind: "title"; treatment: Asset; vessel: Asset; taglineStep?: number; launchLine?: string; thanks?: boolean }
  | { kind: "video"; video: VideoAsset }
  | { kind: "vessel"; shots: VesselShot[] }
  | { kind: "planted"; vessel: Asset; shots: PlantedShot[] }
  | { kind: "audience"; reaches: Reach[] }
  | { kind: "picture"; art: Asset; standInWords: string[] }
  | { kind: "map"; pins: MapPin[] }
  | { kind: "sticker"; front: Asset; sticker: Asset; behind: Asset[]; drawing: Asset; steps: StickerStep[] };

export type VisualOf<Kind extends Visual["kind"]> = Extract<Visual, { kind: Kind }>;

export type Scene = {
  id: string;
  speaker: TeamMember | null;
  ground: Ground;
  visual: Visual;
  /** The words of each beat, in order. Null when nobody speaks during the beat. */
  beats: (string | null)[];
};

export type Fact = { text: string; source?: string; url?: string };

export type Section = { id: string; name: string; scenes: Scene[]; facts: Fact[] };
