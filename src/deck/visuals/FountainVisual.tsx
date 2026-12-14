import type { VisualOf } from "@/content/types";
import { Photo } from "../parts/Photo";
import type { VisualProps } from "./visualProps";

/**
 * The lines that water runs along in the fountain photo, in stage pixels: the jet rising out of the top bowl,
 * and the streams falling from its rim into the basin.
 */
const jet = { left: 952, top: 22, height: 190 };
const streams = [
  { left: 650, top: 281 },
  { left: 684, top: 312 },
  { left: 722, top: 335 },
  { left: 778, top: 362 },
  { left: 819, top: 370 },
  { left: 1122, top: 365 },
  { left: 1162, top: 357 },
  { left: 1200, top: 335 },
  { left: 1232, top: 307 },
  { left: 1255, top: 277 },
];
const BASIN_SURFACE = 932;

/**
 * A marble fountain in a Greek courtyard. Drops run down its streams and up its jet. Each stream is a strip of drops that
 * slides on the graphics card, so the slide stays smooth on any screen.
 */
export function FountainVisual({ visual }: VisualProps<VisualOf<"fountain">>) {
  return (
    <>
      <Photo frame={{ art: visual.photo }} className="absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {streams.map(({ left, top }, order) => (
          <span key={left} className="absolute w-[3px] overflow-hidden opacity-60" style={{ left, top, height: BASIN_SURFACE - top }}>
            <span className="water-fall block w-full" style={{ animationDuration: `${210 + (order % 4) * 25}ms`, animationDelay: `${-order * 40}ms` }} />
          </span>
        ))}
        <span className="absolute w-[5px] overflow-hidden opacity-70" style={jet}>
          <span className="water-rise block w-full" />
        </span>
      </div>
    </>
  );
}
