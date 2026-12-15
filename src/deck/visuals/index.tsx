import type { ComponentType } from "react";
import type { Asset, Visual, VisualOf } from "@/content/types";
import { LegendMapVisual } from "./LegendMapVisual";
import { LegendVisual } from "./LegendVisual";
import { CollageVisual } from "./CollageVisual";
import { CoverVisual } from "./CoverVisual";
import { PersonaVisual } from "./PersonaVisual";
import { PhotoVisual } from "./PhotoVisual";
import { RevealVisual } from "./RevealVisual";
import { StickerVisual } from "./StickerVisual";
import { ThanksVisual } from "./ThanksVisual";
import { VesselVisual } from "./VesselVisual";
import { VideoVisual } from "./VideoVisual";
import type { VisualProps } from "./visualProps";

type Kind = Visual["kind"];

const renderers: { [K in Kind]: ComponentType<VisualProps<VisualOf<K>>> } = {
  cover: CoverVisual,
  photo: PhotoVisual,
  legendMap: LegendMapVisual,
  persona: PersonaVisual,
  legend: LegendVisual,
  reveal: RevealVisual,
  thanks: ThanksVisual,
  video: VideoVisual,
  vessel: VesselVisual,
  collage: CollageVisual,
  sticker: StickerVisual,
};

const framesOf = (frames: { art: Asset }[]) => frames.map((frame) => frame.art);

const assetReaders: { [K in Kind]: (visual: VisualOf<K>) => Asset[] } = {
  cover: (visual) => [visual.logo, visual.picture, visual.surface],
  photo: (visual) => framesOf(visual.frames),
  legendMap: (visual) => [visual.land, visual.surface, visual.fountain],
  persona: (visual) => [visual.portrait.photo, visual.scene.art],
  legend: (visual) => [visual.surface, ...visual.legends.map((legend) => legend.card)],
  reveal: (visual) => [visual.backdrop.art],
  thanks: (visual) => [visual.backdrop.art, visual.logo, ...visual.family.map((portrait) => portrait.photo)],
  video: (visual) => [visual.video],
  vessel: (visual) => visual.shots.flatMap((shot) => shot.vessels),
  collage: (visual) => [visual.surface, ...visual.cards.map((card) => card.studio)],
  sticker: (visual) => [visual.front, visual.sticker, ...visual.behind, visual.drawing],
};

export function assetsOf(visual: Visual) {
  const read = assetReaders[visual.kind] as (visual: Visual) => Asset[];
  return [...new Set(read(visual))];
}

export function BeatVisual({ visual, step, live }: VisualProps) {
  const Renderer = renderers[visual.kind] as ComponentType<VisualProps>;
  return <Renderer visual={visual} step={step} live={live} />;
}
