import { useId, type CSSProperties } from "react";

type BandProgress = { from: number; to: number; seconds: number };

const KEY_SIZE = 24;
const KEY_STROKE = "M0 21H24M21 21V3H3V15H15V9H9";

function percent(fraction: number) {
  return `${Math.min(Math.max(fraction, 0), 1) * 100}%`;
}

/** A faint band uses stroke opacity, because a print turns an element with group opacity into broken dashes. */
function Meander({ faint = false, className = "", style }: { faint?: boolean; className?: string; style?: CSSProperties }) {
  const pattern = useId();
  return (
    <svg className={`absolute inset-0 h-full w-full ${className}`} style={style}>
      <defs>
        <pattern id={pattern} width={KEY_SIZE} height={KEY_SIZE} patternUnits="userSpaceOnUse">
          <path d={KEY_STROKE} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" strokeOpacity={faint ? 0.3 : 1} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${pattern})`} />
    </svg>
  );
}

/** The meander at the foot of every slide is the 60 second clock of the talk: the filled part is the time used so far. */
export function GreekKeyBand({ from, to, seconds }: BandProgress) {
  const run = { "--band-from": percent(from), "--band-to": percent(to), "--band-seconds": `${seconds}s` } as CSSProperties;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-band-rise h-band">
      <Meander faint />
      <Meander className="band-fill text-(--ground-accent)" style={run} />
    </div>
  );
}

export function BandScrim({ className }: { className: string }) {
  return <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 h-[150px] bg-linear-to-t to-transparent ${className}`} />;
}
