import type { VisualOf } from "@/content/types";

export function HeadlineVisual({ visual }: { visual: VisualOf<"headline"> }) {
  const { before, marked, after, paper, date } = visual.clipping;
  return (
    <div className="absolute inset-0 flex items-center justify-center pb-band">
      <figure className="enter-punch w-[1480px] -rotate-2 bg-paper px-[84px] pt-[72px] pb-[60px] text-earth-deep shadow-float">
        <blockquote className="font-display font-extrabold">
          {before && <p className="text-title">{before.trim()}</p>}
          <p className="text-display">
            <mark className="bg-ochre box-decoration-clone px-4 text-earth-deep">{marked}</mark>
          </p>
          <p className="mt-6 text-headline font-bold">{after.trim()}</p>
        </blockquote>
        <figcaption className="mt-10 text-body">
          {paper}, {date}
        </figcaption>
      </figure>
    </div>
  );
}
