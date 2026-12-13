import type { VisualOf } from "@/content/types";
import type { VisualProps } from "./visualProps";

const MARKER_STEP = 1;

/** The clipping lands on the first beat. On the next beat a marker goes across the phrase that the speaker says. */
export function HeadlineVisual({ visual, step }: VisualProps<VisualOf<"headline">>) {
  const { marked, after, paper, date } = visual.clipping;
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <figure className="enter-swap w-[1480px] -rotate-2 bg-cream-raised px-[84px] pt-[72px] pb-[60px] text-navy shadow-float">
        <blockquote className="font-display font-extrabold">
          <p className="text-display">
            <mark className={`marker box-decoration-clone bg-transparent px-4 text-navy ${step >= MARKER_STEP ? "marker-on" : ""}`}>{marked}</mark>
          </p>
          <p className="mt-6 text-headline font-bold">{after}</p>
        </blockquote>
        <figcaption className="mt-10 text-body">
          {paper}, {date}
        </figcaption>
      </figure>
    </div>
  );
}
