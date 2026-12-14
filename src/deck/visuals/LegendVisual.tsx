import type { Legend, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import type { VisualProps } from "./visualProps";

/** Where each postcard lands on the pile, in the order they arrive. Each keeps its own orientation, so only one side is set. */
const landing = ["left-[640px] top-[130px] h-[820px] -rotate-4", "left-[500px] top-[200px] w-[920px] rotate-3", "left-[700px] top-[120px] h-[840px] -rotate-1"];

function Postcard({ legend, order }: { legend: Legend; order: number }) {
  if (!legend.card.src) return null;
  return <img src={asset(legend.card.src)} alt={legend.card.alt} className={`postcard-in absolute drop-shadow-float ${landing[order] ?? landing[0]}`} />;
}

/** On each beat the postcard of one more legend slides in and lands on top of the pile, on terracotta clay. The postcards' own titles name them. */
export function LegendVisual({ visual, step }: VisualProps<VisualOf<"legend">>) {
  return (
    <>
      {visual.surface.src && <img src={asset(visual.surface.src)} alt="" className="absolute inset-0 h-full w-full" />}
      {visual.legends.map((legend, order) => order <= step && <Postcard key={legend.country} legend={legend} order={order} />)}
    </>
  );
}
