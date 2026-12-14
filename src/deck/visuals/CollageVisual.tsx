import { MapPin } from "@phosphor-icons/react";
import type { ArtisanCard, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import type { VisualProps } from "./visualProps";

/**
 * Where each studio print lies, from left to right. The middle print lies lower and on top of the inner edges of the other two.
 * Those edges show only shelves, so each artisan and each tile stays in view.
 */
const spots = [
  { place: "left-[90px] top-[290px] -rotate-4", layer: "z-0" },
  { place: "left-[590px] top-[400px] -rotate-1", layer: "z-10" },
  { place: "left-[1090px] top-[270px] rotate-3", layer: "z-0" },
];

/** A studio photo, printed with a cream border and pinned with the name of its artisan's community. */
function ArtisanPrint({ card, order }: { card: ArtisanCard; order: number }) {
  if (!card.studio.src) return null;
  const { place, layer } = spots[order] ?? spots[0];
  return (
    <figure className={`postcard-in absolute w-[740px] bg-cream-raised p-4 shadow-float ${place} ${layer}`} style={{ animationDuration: "420ms", animationDelay: `${order * 140}ms` }}>
      <img src={asset(card.studio.src)} alt={card.studio.alt} className="aspect-[16/9] w-full object-cover" />
      <figcaption className="absolute -top-9 -left-8 flex items-center gap-2">
        <span className="flex size-24 items-center justify-center rounded-full bg-cream-raised shadow-lift">
          <MapPin aria-hidden weight="fill" className="size-16 text-gold" />
        </span>
        <span className="bg-cream-raised px-4 py-1.5 font-display text-caption font-bold text-navy shadow-lift">{card.place}</span>
      </figcaption>
    </figure>
  );
}

/** The artisans' studio photos slide in quickly one after another and lie side by side on the terracotta clay, each with its pin. */
export function CollageVisual({ visual }: VisualProps<VisualOf<"collage">>) {
  return (
    <>
      {visual.surface.src && <img src={asset(visual.surface.src)} alt="" className="absolute inset-0 h-full w-full" />}
      {visual.cards.map((card, order) => (
        <ArtisanPrint key={card.place} card={card} order={order} />
      ))}
    </>
  );
}
