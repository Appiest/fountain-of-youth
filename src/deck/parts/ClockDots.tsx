import { useId, type CSSProperties } from "react";
import { talk } from "@/content/beats";

type ClockProgress = { from: number; to: number; seconds: number };

const BAND = { width: 1880, height: 48 };
const DOT_PITCH = BAND.width / talk.seconds;
const DOT_RADIUS = 6;

function percent(fraction: number) {
  return `${Math.min(Math.max(fraction, 0), 1) * 100}%`;
}

/** A faint row uses fill opacity, because a print turns an element with group opacity into broken marks. */
function DotRow({ faint = false, className = "", style }: { faint?: boolean; className?: string; style?: CSSProperties }) {
  const pattern = useId();
  return (
    <svg className={`absolute inset-0 h-full w-full ${className}`} style={style}>
      <defs>
        <pattern id={pattern} width={DOT_PITCH} height={BAND.height} patternUnits="userSpaceOnUse">
          <circle cx={DOT_PITCH / 2} cy={BAND.height / 2} r={DOT_RADIUS} fill="currentColor" fillOpacity={faint ? 0.26 : 1} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${pattern})`} />
    </svg>
  );
}

/** The foot of the frame is the clock of the talk: one dot for each second, and a gold dot for each second used. */
export function ClockDots({ from, to, seconds }: ClockProgress) {
  const run = { "--clock-from": percent(from), "--clock-to": percent(to), "--clock-seconds": `${seconds}s` } as CSSProperties;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-frame bottom-0 h-clock text-cream">
      <DotRow faint />
      <DotRow className="clock-fill text-gold-lit" style={run} />
    </div>
  );
}
