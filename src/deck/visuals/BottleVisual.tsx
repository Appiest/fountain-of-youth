import type { Asset, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { Vessel } from "../parts/Vessel";

function FullBleed({ art }: { art: Asset & { src: string } }) {
  return <img src={asset(art.src)} alt={art.alt} className="enter-push absolute inset-0 h-full w-full object-cover" />;
}

function Sunlight() {
  return <div aria-hidden className="absolute inset-0 bg-radial-[at_18%_8%] from-white/45 to-transparent to-65%" />;
}

function hasFile(art: Asset): art is Asset & { src: string } {
  return art.src !== null;
}

export function BottleVisual({ visual }: { visual: VisualOf<"bottle"> }) {
  if (hasFile(visual.art)) return <FullBleed art={visual.art} />;
  return (
    <div className="absolute inset-0 flex items-end justify-center pb-[44px]">
      <Sunlight />
      <Vessel className="enter-rise relative h-[990px]" />
    </div>
  );
}

export function BottlesVisual({ visual }: { visual: VisualOf<"bottles"> }) {
  if (hasFile(visual.art)) return <FullBleed art={visual.art} />;
  return (
    <div className="absolute inset-0 flex items-end justify-center gap-[40px] pb-[64px]">
      <Sunlight />
      {visual.legends.map(({ name, ground }, index) => (
        <div key={name} className="enter-rise relative" style={{ animationDelay: `${index * 90}ms` }}>
          <Vessel label={{ ground, name }} className="h-[860px]" />
        </div>
      ))}
    </div>
  );
}
