import { MapPin } from "@phosphor-icons/react";
import type { ArtisanCard, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import type { VisualProps } from "./visualProps";

/** How each studio print lands on the pile, in the order they arrive. They share one spot, so the last one covers the others. */
const landing = ["-rotate-4", "rotate-3", "-rotate-1"];

/** A studio photo, printed with a cream border. The print on top of the pile is pinned with the name of its artisan's community. */
function ArtisanPrint({ card, order, onTop }: { card: ArtisanCard; order: number; onTop: boolean }) {
  if (!card.studio.src) return null;
  return (
    <figure
      className={`postcard-in absolute top-[200px] left-[460px] w-[1000px] bg-cream-raised p-4 shadow-float ${landing[order] ?? landing[0]}`}
      style={{ animationDuration: "420ms", animationDelay: `${order * 140}ms` }}
    >
      <img src={asset(card.studio.src)} alt={card.studio.alt} className="aspect-[16/9] w-full object-cover" />
      {onTop && (
        <figcaption className="absolute -top-9 -left-8 flex items-center gap-2">
          <span className="flex size-24 items-center justify-center rounded-full bg-cream-raised shadow-lift">
            <MapPin aria-hidden weight="fill" className="size-16 text-gold" />
          </span>
          <span className="bg-cream-raised px-4 py-1.5 font-display text-caption font-bold text-navy shadow-lift">{card.place}</span>
        </figcaption>
      )}
    </figure>
  );
}

/**
 * The artisans' studio photos slide in quickly one after another and stack on the terracotta clay like the postcards.
 * They arrive in reverse, so the first artisan, from St. Sophia, lands last and lies on top.
 */
export function CollageVisual({ visual }: VisualProps<VisualOf<"collage">>) {
  const arriving = [...visual.cards].reverse();
  return (
    <>
      {visual.surface.src && <img src={asset(visual.surface.src)} alt="" className="absolute inset-0 h-full w-full" />}
      {arriving.map((card, order) => (
        <ArtisanPrint key={card.place} card={card} order={order} onTop={order === arriving.length - 1} />
      ))}
    </>
  );
}
