export type TeamMember = "Alene" | "Christine" | "Sara" | "Sam" | "Brendan";

/** Slides are white. The legends and the artisans' collage lie on grainy terracotta clay. The three bottles stand on dark burnt orange, like a studio product shot. */
export type Ground = "white" | "cream" | "dark";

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

/** One step of a vessel scene. The first vessel stays in its position, and the others stand beside it. With `closeOnLabels` the camera moves in until the labels fill the slide. */
export type VesselShot = { vessels: Asset[]; closeOnLabels?: boolean };

/** on: the oval is on the label. lifted: one edge is up. off: the oval is beside the label. drawn: a child's drawing is in its place. */
export type StickerPose = "on" | "lifted" | "off" | "drawn";

/** One step of a sticker scene. `editions` is the number of labels on the screen. */
export type StickerStep = { pose: StickerPose; editions: number };

/** A legend of the fountain of youth: its approved postcard, and the country it comes from. */
export type Legend = { card: Asset; country: string };

/** A culture that tells of water which makes people young again, the place of its pin on the world map, in degrees, and the page that supports it. */
export type LegendPin = { place: string; legend: string; latitude: number; longitude: number; source: string; url: string };

/**
 * A person's face, cut from a photo. `face` is the middle of the face, as fractions of the photo's width and height,
 * and `span` is the share of the photo's height that the portrait shows.
 */
export type Portrait = { photo: Asset; name: string; face: { x: number; y: number }; span: number };

/** An artisan's studio photo, and where their face is in it, as fractions of its width and height. The face sets the crop of the upright phone screen. */
export type ArtisanCard = { studio: Asset; face: { x: number; y: number } };

/** A photo on a slide. `name` and `place` caption it; `focus` is the CSS object-position that keeps its subject in frame. */
export type Frame = { art: Asset; name?: string; place?: string; focus?: string };

/**
 * A scene keeps one layout, and each beat of the scene changes one part of it.
 * Where a visual has a list of steps, the list has one entry for each beat.
 */
export type Visual =
  | { kind: "cover"; logo: Asset; picture: Asset; surface: Asset }
  | { kind: "photo"; frames: Frame[] }
  | { kind: "legendMap"; land: Asset; surface: Asset; pins: LegendPin[]; fountain: Asset }
  | { kind: "persona"; portrait: Portrait; scene: Frame }
  | { kind: "legend"; legends: Legend[]; surface: Asset }
  | { kind: "reveal"; backdrop: Frame }
  | { kind: "thanks"; backdrop: Frame; logo: Asset; family: Portrait[] }
  | { kind: "video"; video: VideoAsset }
  | { kind: "vessel"; shots: VesselShot[] }
  | { kind: "collage"; cards: ArtisanCard[]; surface: Asset }
  | { kind: "sticker"; front: Asset; sticker: Asset; behind: Asset[]; drawing: Asset; steps: StickerStep[] };

export type VisualOf<Kind extends Visual["kind"]> = Extract<Visual, { kind: Kind }>;

export type Scene = {
  id: string;
  /** One name when one person says the whole scene. A list with one name for each beat when the speaker changes inside the scene. */
  speaker: TeamMember | TeamMember[] | null;
  ground: Ground;
  visual: Visual;
  /** The words of each beat, in order. Null when nobody speaks during the beat. */
  beats: (string | null)[];
};

export type Fact = { text: string; source?: string; url?: string };

export type Section = { id: string; name: string; scenes: Scene[]; facts: Fact[] };
