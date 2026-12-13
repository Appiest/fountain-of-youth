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

/** `grows` is the step at which the speaker names the place and its label grows. Null for a place that nobody names. */
export type MapPin = { name: string; lon: number; lat: number; grows: number | null; labelSide: "left" | "right" | "above" | "below" };

/** One step of a vessel scene. The first vessel stays in its position, and the others stand beside it. */
export type VesselShot = { words: string | null; vessels: Asset[] };

/**
 * A scene keeps one layout, and each beat of the scene changes one part of it.
 * Where a visual has a list of steps, the list has one entry for each beat.
 */
export type Visual =
  | { kind: "words"; steps: string[]; ripples?: boolean }
  | { kind: "legend"; legends: Legend[] }
  | { kind: "legends"; legends: Legend[]; counts: number[] }
  | { kind: "photoWords"; photo: Asset; steps: (string | null)[] }
  | { kind: "headline"; clipping: Clipping }
  | { kind: "title"; treatment: Asset; vessel: Asset; launchLine?: string; thanks?: boolean }
  | { kind: "video"; video: VideoAsset }
  | { kind: "vessel"; shots: VesselShot[] }
  | { kind: "persona"; persona: Persona }
  | { kind: "phone"; video: VideoAsset }
  | { kind: "picture"; art: Asset; standInWords: string[] }
  | { kind: "map"; pins: MapPin[] };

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
