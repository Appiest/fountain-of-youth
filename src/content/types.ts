export type TeamMember = "Alene" | "Christine" | "Sara" | "Sam" | "Brendan";

export type Ground = "earth" | "night" | "clay" | "water" | "teal" | "aqua" | "ochre" | "paper";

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

export type Legend = { name: string; art: Asset; ground: Ground };

export type Clipping = { before: string; marked: string; after: string; paper: string; date: string };

export type Persona = { name: string; age: number; home: string; photo: Asset };

export type MapPin = { name: string; lon: number; lat: number; spoken: boolean; labelSide: "left" | "right" | "above" | "below" };

export type Visual =
  | { kind: "wordmark" }
  | { kind: "legend"; legend: Legend }
  | { kind: "legends"; legends: Legend[] }
  | { kind: "photoWords"; words: string; photo: Asset }
  | { kind: "words"; words: string; ripples?: boolean }
  | { kind: "headline"; clipping: Clipping }
  | { kind: "notice" }
  | { kind: "title"; art: Asset; launchLine?: string; thanks?: boolean }
  | { kind: "video"; video: VideoAsset }
  | { kind: "bottle"; art: Asset }
  | { kind: "bottles"; art: Asset; legends: Legend[] }
  | { kind: "picture"; art: Asset; standInWords: string }
  | { kind: "persona"; persona: Persona }
  | { kind: "phone"; video: VideoAsset }
  | { kind: "map"; pins: MapPin[] };

export type VisualOf<Kind extends Visual["kind"]> = Extract<Visual, { kind: Kind }>;

export type Beat = {
  id: string;
  /** Second of the talk at which the speaker starts this phrase. */
  time: number;
  /** Null when nobody speaks during the beat. */
  phrase: string | null;
  speaker: TeamMember | null;
  ground: Ground;
  visual: Visual;
};

export type Fact = { text: string; source?: string; url?: string };

export type Slide = { id: string; name: string; beats: Beat[]; facts: Fact[] };
