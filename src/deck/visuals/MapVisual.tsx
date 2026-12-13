import type { MapPin, VisualOf } from "@/content/types";
import { laCityLand, laCountyLand, projectToStage } from "@/content/laMap";

const PIN_RADIUS = 17;
const LABEL_GAP = 34;

const labelSize = { spoken: 64, quiet: 32 };

const labelPlacement: Record<MapPin["labelSide"], { anchor: "start" | "middle" | "end"; dx: number; dy: (size: number) => number }> = {
  right: { anchor: "start", dx: LABEL_GAP, dy: (size) => size * 0.34 },
  left: { anchor: "end", dx: -LABEL_GAP, dy: (size) => size * 0.34 },
  above: { anchor: "middle", dx: 0, dy: () => -LABEL_GAP },
  below: { anchor: "middle", dx: 0, dy: (size) => LABEL_GAP + size * 0.72 },
};

function FountainPin({ pin, order }: { pin: MapPin; order: number }) {
  const { x, y } = projectToStage(pin.lon, pin.lat);
  const size = pin.spoken ? labelSize.spoken : labelSize.quiet;
  const placement = labelPlacement[pin.labelSide];
  const delay = { animationDelay: `${order * 120}ms` };
  return (
    <g>
      <circle cx={x} cy={y} r={PIN_RADIUS * 3.4} fill="none" strokeWidth="4" className="ripple-ring stroke-water" style={delay} />
      <circle cx={x} cy={y} r={PIN_RADIUS * 2.1} fill="none" strokeWidth="4" className="ripple-ring stroke-water" style={delay} />
      <circle cx={x} cy={y} r={PIN_RADIUS} strokeWidth="6" className="fill-clay stroke-paper-raised" />
      <text
        x={x + placement.dx}
        y={y + placement.dy(size)}
        fontSize={size}
        textAnchor={placement.anchor}
        strokeWidth={size / 5}
        className={`fill-earth-deep stroke-paper font-display [paint-order:stroke] ${pin.spoken ? "font-extrabold" : "font-semibold"}`}
      >
        {pin.name}
      </text>
    </g>
  );
}

export function MapVisual({ visual }: { visual: VisualOf<"map"> }) {
  const places = visual.pins.map((pin) => pin.name).join(", ");
  return (
    <svg viewBox="0 0 1920 1080" role="img" aria-label={`Map of Los Angeles with fountains at ${places}`} className="absolute inset-0 h-full w-full">
      <path d={laCountyLand} className="fill-paper" />
      <path d={laCityLand} fillRule="evenodd" className="fill-ochre" />
      <rect y="968" width="1920" height="112" fill="url(#map-foot)" />
      <defs>
        <linearGradient id="map-foot" x1="0" x2="0" y1="1" y2="0">
          <stop offset="0.6" style={{ stopColor: "var(--color-water)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-water)" }} stopOpacity="0" />
        </linearGradient>
      </defs>
      {visual.pins.map((pin, order) => (
        <FountainPin key={pin.name} pin={pin} order={order} />
      ))}
    </svg>
  );
}
