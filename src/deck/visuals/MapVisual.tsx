import type { MapPin, VisualOf } from "@/content/types";
import { laCityLand, laCountyLand, projectToStage } from "@/content/laMap";
import type { VisualProps } from "./visualProps";

const PIN_RADIUS = 17;
const LABEL_GAP = 34;

const labelSize = { named: 64, quiet: 32 };

const labelPlacement: Record<MapPin["labelSide"], { anchor: "start" | "middle" | "end"; dx: number; dy: (size: number) => number }> = {
  right: { anchor: "start", dx: LABEL_GAP, dy: (size) => size * 0.34 },
  left: { anchor: "end", dx: -LABEL_GAP, dy: (size) => size * 0.34 },
  above: { anchor: "middle", dx: 0, dy: () => -LABEL_GAP },
  below: { anchor: "middle", dx: 0, dy: (size) => LABEL_GAP + size * 0.72 },
};

/** A pin is a gold dot, like the dots of the label's oval. Its label grows on the beat in which the speaker names the place. */
function FountainPin({ pin, order, step }: { pin: MapPin; order: number; step: number }) {
  const { x, y } = projectToStage(pin.lon, pin.lat);
  const isNamed = pin.grows !== null && step >= pin.grows;
  const size = isNamed ? labelSize.named : labelSize.quiet;
  const placement = labelPlacement[pin.labelSide];
  const delay = { animationDelay: `${order * 90}ms` };
  return (
    <g>
      <g key={step}>
        <circle cx={x} cy={y} r={PIN_RADIUS * 3.4} fill="none" strokeWidth="4" className="ripple-ring stroke-navy" style={delay} />
        <circle cx={x} cy={y} r={PIN_RADIUS * 2.1} fill="none" strokeWidth="4" className="ripple-ring stroke-navy" style={delay} />
      </g>
      <circle cx={x} cy={y} r={PIN_RADIUS} strokeWidth="5" className="fill-gold-lit stroke-navy" />
      <text
        x={x + placement.dx}
        y={y + placement.dy(size)}
        textAnchor={placement.anchor}
        strokeWidth={size / 5}
        style={{ fontSize: size }}
        className={`grows fill-navy stroke-cream-raised font-display [paint-order:stroke] ${isNamed ? "font-extrabold" : "font-semibold"}`}
      >
        {pin.name}
      </text>
    </g>
  );
}

/** The sea is the glaze of the slide. The county is cream and the city is a deeper cream. */
export function MapVisual({ visual, step }: VisualProps<VisualOf<"map">>) {
  const places = visual.pins.map((pin) => pin.name).join(", ");
  return (
    <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Map of Los Angeles with fountains at ${places}`} className="absolute inset-0 h-full w-full">
      <path d={laCountyLand} className="fill-cream-raised" />
      <path d={laCityLand} fillRule="evenodd" className="fill-cream-sunken" />
      {visual.pins.map((pin, order) => (
        <FountainPin key={pin.name} pin={pin} order={order} step={step} />
      ))}
    </svg>
  );
}
