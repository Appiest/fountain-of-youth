import type { VisualOf } from "@/content/types";

const sizeSteps = [
  { maxLetters: 6, size: "text-colossal" },
  { maxLetters: 14, size: "text-poster" },
  { maxLetters: 30, size: "text-display" },
];

function sizeFor(words: string) {
  return sizeSteps.find((step) => words.length <= step.maxLetters)?.size ?? "text-headline";
}

const RIPPLE_RADII = [150, 290, 430, 570, 710];

function Ripples() {
  return (
    <svg aria-hidden viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full">
      {RIPPLE_RADII.map((radius, index) => (
        <circle
          key={radius}
          cx="1420"
          cy="560"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          className="ripple-ring"
          style={{ animationDelay: `${index * 110}ms` }}
        />
      ))}
    </svg>
  );
}

export function HugeWords({ words, ripples = false }: { words: string; ripples?: boolean }) {
  return (
    <div className="absolute inset-0 flex items-center px-stage-x pb-band">
      {ripples && <Ripples />}
      <p className={`enter-punch relative origin-left font-display font-extrabold text-balance ${sizeFor(words)}`}>{words}</p>
    </div>
  );
}

export function WordsVisual({ visual }: { visual: VisualOf<"words"> }) {
  return <HugeWords words={visual.words} ripples={visual.ripples} />;
}
