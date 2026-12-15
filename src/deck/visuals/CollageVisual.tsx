import { CameraRotate, Lightning } from "@phosphor-icons/react";
import type { ArtisanCard, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import type { VisualProps } from "./visualProps";

/** The phone's screen, in pixels: the photo fills all of it, as in the camera of a recent iPhone. */
const screen = { width: 384, height: 812 };
const photoAspect = 1672 / 941;

/** Where each phone sits in the fan, in the order of the cards: the first stands in the middle, in front; the others lean out to either side behind it. */
const fan = [
  "z-10",
  "-translate-x-[440px] translate-y-10 -rotate-10 scale-90",
  "translate-x-[440px] translate-y-10 rotate-10 scale-90",
];

/** The horizontal crop that keeps the artisan's face in the middle of the upright screen. */
function faceInMiddle(face: ArtisanCard["face"]) {
  const photoWidth = screen.height * photoAspect;
  const shift = (photoWidth * face.x - screen.width / 2) / (photoWidth - screen.width);
  return `${Math.min(1, Math.max(0, shift)) * 100}% 0%`;
}

/** The camera's shutter: a white disc inside a white ring, with a dark gap between them. */
function Shutter() {
  return (
    <span className="block rounded-full bg-white p-[5px]">
      <span className="block rounded-full bg-phone p-[4px]">
        <span className="block size-[64px] rounded-full bg-white" />
      </span>
    </span>
  );
}

/** The camera controls laid over the bottom of the photo: the mode, the shutter and the lens flip. */
function CameraControls() {
  return (
    <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-5 bg-linear-to-t from-phone/85 via-phone/55 to-transparent pt-16 pb-12">
      <span className="font-display text-fineprint font-bold text-camera">Photo</span>
      <div className="grid w-full grid-cols-3 items-center justify-items-center px-6">
        <span className="flex size-12 items-center justify-center rounded-full bg-phone/60 font-display text-fineprint font-bold text-camera">1×</span>
        <Shutter />
        <span className="flex size-14 items-center justify-center rounded-full bg-white/20">
          <CameraRotate aria-hidden className="size-8" />
        </span>
      </div>
    </div>
  );
}

/** The first phone waits until the slide has started to fade in. The others come on a key press, so they start at once. */
const SLIDE_FADE_STARTED_MS = 120;

/** A studio photo filling the screen of an upright iPhone in camera mode, as if the artisan is about to have their picture taken. */
function ArtisanPhone({ card, place, order }: { card: ArtisanCard; place: string; order: number }) {
  if (!card.studio.src) return null;
  return (
    <figure
      className={`phone-in absolute rounded-[64px] bg-phone p-3.5 shadow-float ${place}`}
      style={{ animationDelay: `${order === 0 ? SLIDE_FADE_STARTED_MS : 0}ms` }}
    >
      <div className="relative overflow-hidden rounded-[52px] text-white" style={screen}>
        <img
          src={asset(card.studio.src)}
          alt={card.studio.alt}
          className="h-full w-full object-cover"
          style={{ objectPosition: faceInMiddle(card.face) }}
        />
        <span aria-hidden className="absolute top-4 left-1/2 h-[34px] w-[112px] -translate-x-1/2 rounded-full bg-black" />
        <Lightning aria-hidden weight="fill" className="absolute top-5 left-8 size-8 drop-shadow" />
        <CameraControls />
      </div>
    </figure>
  );
}

/**
 * The three artisans fan out on the terracotta clay, each in an iPhone camera; the first, from St. Sophia, stands in front in the middle.
 * One phone pops up from the bottom on each beat: the middle one, then the left, then the right.
 */
export function CollageVisual({ visual, step }: VisualProps<VisualOf<"collage">>) {
  return (
    <>
      {visual.surface.src && <img src={asset(visual.surface.src)} alt="" className="absolute inset-0 h-full w-full" />}
      <div className="absolute inset-0 flex items-center justify-center">
        {visual.cards.map((card, order) => order <= step && <ArtisanPhone key={card.studio.src} card={card} place={fan[order] ?? fan[0]} order={order} />)}
      </div>
    </>
  );
}
