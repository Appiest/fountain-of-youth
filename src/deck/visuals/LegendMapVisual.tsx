import { MapPin } from "@phosphor-icons/react";
import type { LegendPin, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { mapSize, onMap } from "@/lib/worldMap";
import { FountainPhoto } from "../parts/FountainPhoto";
import type { VisualProps } from "./visualProps";

const PIN_STAGGER_MS = 55;

/** A pin whose tip stands on its place, with a white eye over land and sea alike. Pins further south lie in front, as on a pinboard seen from below. */
function Pin({ pin, order }: { pin: LegendPin; order: number }) {
  const { x, y } = onMap(pin.longitude, pin.latitude);
  return (
    <span
      aria-hidden
      className="pin-in absolute size-12 -translate-x-1/2 -translate-y-[93%] text-blue drop-shadow-pin"
      style={{ left: x, top: y, zIndex: Math.round(90 - pin.latitude), animationDelay: `${order * PIN_STAGGER_MS}ms` }}
    >
      <span className="absolute top-[40.6%] left-1/2 size-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      <MapPin weight="fill" className="relative size-full" />
    </span>
  );
}

/** The land of the world, cut out of the terracotta clay of the vessel. */
function Land({ land, surface }: { land: string; surface: string | null }) {
  const outline = `url(${asset(land)})`;
  return (
    <div
      className="absolute inset-0 bg-gold bg-cover"
      style={{
        backgroundImage: surface ? `url(${asset(surface)})` : undefined,
        maskImage: outline,
        WebkitMaskImage: outline,
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
      }}
    />
  );
}

/**
 * First the world. On the next beat a pin drops on each culture that tells of water which makes people young, from west to east.
 * On the last beat the fountain takes the place of the map.
 */
export function LegendMapVisual({ visual, step }: VisualProps<VisualOf<"legendMap">>) {
  const westToEast = [...visual.pins].sort((one, other) => one.longitude - other.longitude);
  return (
    <>
      <div
        role="img"
        aria-label={`A map of the world${step >= 1 ? ` with a pin on ${visual.pins.map((pin) => pin.place).join(", ")}` : ""}`}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={mapSize}
      >
        {visual.land.src && <Land land={visual.land.src} surface={visual.surface.src} />}
        {step >= 1 && westToEast.map((pin, order) => <Pin key={pin.place} pin={pin} order={order} />)}
      </div>
      {step >= 2 && <FountainPhoto photo={visual.fountain} className="enter-fade" />}
    </>
  );
}
