import { talk } from "@/content/beats";
import { Wordmark } from "./Wordmark";

/** wide: the words have the full width. column: a picture stands on the right. besideVessel: the slim bottle stands on the right. */
type Measure = "wide" | "column" | "besideVessel";

type SizeStep = { longestWord: number; letters: number; size: string };

const sizeSteps: Record<Measure, SizeStep[]> = {
  wide: [
    { longestWord: 7, letters: 6, size: "text-colossal" },
    { longestWord: 11, letters: 14, size: "text-poster" },
    { longestWord: 16, letters: 30, size: "text-display" },
  ],
  column: [
    { longestWord: 5, letters: 5, size: "text-poster" },
    { longestWord: 8, letters: 40, size: "text-display" },
  ],
  besideVessel: [
    { longestWord: 5, letters: 5, size: "text-poster" },
    { longestWord: 11, letters: 40, size: "text-display" },
  ],
};

const wordmarkSize: Record<Measure, string> = { wide: "text-poster", column: "text-display", besideVessel: "text-display" };
const boxWidth: Record<Measure, string> = { wide: "right-words-x", column: "w-words-column", besideVessel: "w-words-beside-vessel" };

function sizeFor(words: string, measure: Measure) {
  const longestWord = Math.max(...words.split(/\s+/).map((word) => word.length));
  const fitting = sizeSteps[measure].find((step) => words.length <= step.letters && longestWord <= step.longestWord);
  return fitting?.size ?? "text-headline";
}

/** A few very large words at the left edge. The product name is always set as the logotype. */
export function HugeWords({ words, measure = "wide" }: { words: string; measure?: Measure }) {
  return (
    <div className={`absolute inset-y-0 left-words-x flex items-center ${boxWidth[measure]}`}>
      {words === talk.title ? (
        <p key={words} className="enter-swap origin-left">
          <Wordmark className={wordmarkSize[measure]} />
        </p>
      ) : (
        <p key={words} className={`enter-swap origin-left font-display font-extrabold text-balance ${sizeFor(words, measure)}`}>
          {words}
        </p>
      )}
    </div>
  );
}
