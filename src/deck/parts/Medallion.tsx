import type { ReactNode } from "react";
import type { Asset } from "@/content/types";
import { asset } from "@/lib/asset";

/** The oval of the final label, measured on the label in pixels: a gold band with two rows of dots between two ink lines. */
const OVAL = { width: 282, height: 382 };
const INK_LINE = 1.4;
const BAND = 8;
const DOT_ROW_OFFSET = 1.9;
const DOT_PITCH = "0 5.2";

function ringAt(inset: number) {
  return { cx: OVAL.width / 2, cy: OVAL.height / 2, rx: OVAL.width / 2 - inset, ry: OVAL.height / 2 - inset, fill: "none" };
}

const bandCentre = INK_LINE + BAND / 2;

/** The motif of the deck. It frames a picture the way the label frames its illustration. */
export function Medallion({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[282/382] ${className}`}>
      <div className="absolute inset-[1%] rounded-[50%] bg-cream" />
      <div className="absolute inset-x-[3.6%] inset-y-[2.7%] overflow-hidden rounded-[50%]">{children}</div>
      <svg aria-hidden viewBox={`0 0 ${OVAL.width} ${OVAL.height}`} className="absolute inset-0 h-full w-full">
        <ellipse {...ringAt(bandCentre)} strokeWidth={BAND} className="stroke-gold-lit" />
        <ellipse {...ringAt(bandCentre - DOT_ROW_OFFSET)} strokeWidth="1.7" strokeDasharray={DOT_PITCH} strokeLinecap="round" strokeOpacity="0.62" className="stroke-ink" />
        <ellipse
          {...ringAt(bandCentre + DOT_ROW_OFFSET)}
          strokeWidth="1.7"
          strokeDasharray={DOT_PITCH}
          strokeDashoffset="2.6"
          strokeLinecap="round"
          strokeOpacity="0.62"
          className="stroke-ink"
        />
        <ellipse {...ringAt(INK_LINE / 2)} strokeWidth={INK_LINE} className="stroke-ink" />
        <ellipse {...ringAt(INK_LINE * 1.5 + BAND)} strokeWidth={INK_LINE} className="stroke-ink" />
      </svg>
    </div>
  );
}

/** The picture in a medallion. While the file is missing, the oval stays empty, like the label after the sticker is off. */
export function MedallionArt({ art }: { art: Asset }) {
  if (!art.src) return null;
  return <img src={asset(art.src)} alt={art.alt} className="enter-fade absolute inset-0 h-full w-full object-cover" />;
}
