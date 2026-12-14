import { PencilSimpleLine } from "@phosphor-icons/react";
import { useId } from "react";
import type { Asset, StickerPose, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { HugeWords } from "../parts/HugeWords";
import { Medallion, MedallionArt } from "../parts/Medallion";
import { PictureColumn } from "../parts/PictureColumn";
import { Reveal } from "../parts/Reveal";
import { atStep } from "../parts/steps";
import type { VisualProps } from "./visualProps";

/** The labels behind the front label, like cards in a hand. */
const fanned = ["sticker-fan-left", "sticker-fan-right"];

const stickerPose: Record<StickerPose, string> = { on: "", lifted: "sticker-lifted", off: "sticker-off", drawn: "sticker-off" };

/** The oval in the units of Medallion, and the fold of the lifted sticker. `.sticker-lifted` in globals.css cuts the sticker along the same line. */
const OVAL = { width: 282, height: 382 };
const FOLD = { from: { x: 90, y: 0 }, to: { x: 282, y: 260 } };
const foldAngle = (Math.atan2(FOLD.to.y - FOLD.from.y, FOLD.to.x - FOLD.from.x) * 180) / Math.PI;
const mirrorInFold = `translate(${FOLD.from.x} ${FOLD.from.y}) rotate(${foldAngle}) scale(1 -1) rotate(${-foldAngle}) translate(${-FOLD.from.x} ${-FOLD.from.y})`;
const beyondFold = `${FOLD.from.x},${FOLD.from.y} ${OVAL.width},0 ${FOLD.to.x},${FOLD.to.y}`;
const foldMiddle = { x: (FOLD.from.x + FOLD.to.x) / 2, y: (FOLD.from.y + FOLD.to.y) / 2 };

/** The part of the sticker beyond the fold, folded back on the sticker. It shows the paper side, which has no picture. */
function StickerFlap() {
  const id = useId();
  return (
    <svg aria-hidden viewBox={`0 0 ${OVAL.width} ${OVAL.height}`} className="enter-fade absolute inset-0 h-full w-full overflow-visible">
      <defs>
        <clipPath id={`${id}-beyond`}>
          <polygon points={beyondFold} />
        </clipPath>
        <linearGradient id={`${id}-crease`} gradientUnits="userSpaceOnUse" x1={foldMiddle.x} y1={foldMiddle.y} x2={foldMiddle.x + 71} y2={foldMiddle.y - 52}>
          <stop offset="0" stopColor="var(--color-navy-deep)" stopOpacity="0.3" />
          <stop offset="0.45" stopColor="var(--color-navy-deep)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={mirrorInFold} className="sticker-flap">
        <g clipPath={`url(#${id}-beyond)`}>
          <ellipse cx={OVAL.width / 2} cy={OVAL.height / 2} rx={OVAL.width / 2} ry={OVAL.height / 2} className="fill-cream-raised" />
          <ellipse cx={OVAL.width / 2} cy={OVAL.height / 2} rx={OVAL.width / 2} ry={OVAL.height / 2} fill={`url(#${id}-crease)`} />
        </g>
      </g>
    </svg>
  );
}

/** The place where the sticker was. A child draws there. Until a real drawing arrives, a pencil marks the place. */
function PlaceForDrawing({ drawing, isDrawn }: { drawing: Asset; isDrawn: boolean }) {
  return (
    <Medallion className="h-full">
      {isDrawn && <MedallionArt art={drawing} />}
      {isDrawn && !drawing.src && (
        <div className="enter-part absolute inset-0 flex items-center justify-center">
          <PencilSimpleLine aria-hidden weight="bold" className="size-[42%] text-navy" />
        </div>
      )}
    </Medallion>
  );
}

/**
 * The front label is the real label picture. The oval of the label is drawn again on top of it, in the same position,
 * so that it can lift and come off as a sticker.
 */
export function StickerVisual({ visual, step }: VisualProps<VisualOf<"sticker">>) {
  const { front, sticker, behind, drawing, steps } = visual;
  const { words, pose, editions } = atStep(steps, step);
  return (
    <>
      <HugeWords words={words} measure="column" />
      <PictureColumn>
        <div className="relative aspect-[990/1402] h-[780px]">
          {behind.map((label, position) => (
            <Reveal key={label.needs} shown={editions > position + 1} className="absolute inset-0">
              {label.src && <img src={asset(label.src)} alt={label.alt} className={`h-full w-full shadow-lift ${fanned[position]}`} />}
            </Reveal>
          ))}
          {front.src && <img src={asset(front.src)} alt={front.alt} className="relative h-full w-full shadow-float" />}
          <div className="sticker-place">
            {pose !== "on" && <PlaceForDrawing drawing={drawing} isDrawn={pose === "drawn"} />}
            <div className={`sticker absolute inset-0 ${stickerPose[pose]}`}>
              <Medallion className="h-full">
                <MedallionArt art={sticker} />
              </Medallion>
            </div>
            {pose === "lifted" && <StickerFlap />}
          </div>
        </div>
      </PictureColumn>
    </>
  );
}
