"use client";

import { useId } from "react";
import { talk } from "@/content/beats";
import type { Ground } from "@/content/types";

export const VESSEL_BODY =
  "M138 40C138 52 150 58 150 70C150 100 158 120 158 150C158 200 110 215 75 290C48 345 34 380 38 420C42 490 70 560 96 600L304 600C330 560 358 490 362 420C366 380 352 345 325 290C290 215 242 200 242 150C242 120 250 100 250 70C250 58 262 52 262 40Z";
const LABEL_BAND = "M0 318Q200 346 400 318L400 492Q200 522 0 492Z";
const THROWING_RINGS = [118, 176, 232, 268, 300, 540, 566, 588];
const [wordmarkTop, wordmarkBottom] = ["Fountain", "of Youth"];

const labelPaint: Record<Ground, { fill: string; ink: string }> = {
  earth: { fill: "var(--color-earth-deep)", ink: "var(--color-ochre)" },
  night: { fill: "var(--color-night)", ink: "var(--color-ochre)" },
  clay: { fill: "var(--color-ochre)", ink: "var(--color-earth)" },
  water: { fill: "var(--color-water)", ink: "var(--color-paper)" },
  teal: { fill: "var(--color-water-light)", ink: "var(--color-earth-deep)" },
  aqua: { fill: "var(--color-water-pale)", ink: "var(--color-earth-deep)" },
  ochre: { fill: "var(--color-ochre)", ink: "var(--color-earth-deep)" },
  paper: { fill: "var(--color-paper)", ink: "var(--color-earth)" },
};

export type VesselLabel = { ground: Ground; name?: string };

function LabelText({ label }: { label: VesselLabel }) {
  const { ink } = labelPaint[label.ground];
  if (label.name) {
    return (
      <g fill={ink} textAnchor="middle">
        <text x="200" y="392" fontSize="25" className="font-wordmark">
          {talk.title}
        </text>
        <text x="200" y="448" fontSize="42" className="font-display font-bold">
          {label.name}
        </text>
      </g>
    );
  }
  return (
    <g fill={ink} textAnchor="middle" className="font-wordmark">
      <text x="200" y="402" fontSize="50">
        {wordmarkTop}
      </text>
      <text x="200" y="452" fontSize="50">
        {wordmarkBottom}
      </text>
    </g>
  );
}

export function Vessel({ label, className }: { label?: VesselLabel; className?: string }) {
  const id = useId();
  const [clay, body, grain, glow, soft] = ["clay", "body", "grain", "glow", "soft"].map((name) => `${id}-${name}`);

  return (
    <svg viewBox="0 0 400 660" className={`overflow-visible ${className ?? ""}`} role="img" aria-label="Clay vessel">
      <defs>
        <linearGradient id={clay} gradientUnits="userSpaceOnUse" x1="38" x2="362" y1="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-clay)" }} />
          <stop offset="0.2" style={{ stopColor: "var(--color-clay-lit)" }} />
          <stop offset="0.52" style={{ stopColor: "var(--color-clay)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-clay-shade)" }} />
        </linearGradient>
        <linearGradient id={glow} gradientUnits="userSpaceOnUse" x1="38" x2="362" y1="0" y2="0">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="0.2" stopColor="white" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="black" stopOpacity="0" />
          <stop offset="1" stopColor="black" stopOpacity="0.42" />
        </linearGradient>
        <clipPath id={body}>
          <path d={VESSEL_BODY} />
        </clipPath>
        <filter id={grain} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.35" numOctaves="3" seed="7" />
          <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.08  0 0 0 0 0.03  0 0 0 0.9 -0.28" />
        </filter>
        <filter id={soft} x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <ellipse cx="262" cy="606" rx="190" ry="14" filter={`url(#${soft})`} style={{ fill: "var(--color-night)" }} opacity="0.4" />
      <path d={VESSEL_BODY} fill={`url(#${clay})`} />
      <g clipPath={`url(#${body})`}>
        <rect width="400" height="660" filter={`url(#${grain})`} />
        {THROWING_RINGS.map((height) => (
          <path key={height} d={`M0 ${height}Q200 ${height + 16} 400 ${height}`} fill="none" strokeWidth="2" opacity="0.22" style={{ stroke: "var(--color-clay-shade)" }} />
        ))}
        {label && (
          <>
            <path d={LABEL_BAND} fill={labelPaint[label.ground].fill} />
            <LabelText label={label} />
            <path d={LABEL_BAND} fill={`url(#${glow})`} />
          </>
        )}
      </g>
      <ellipse cx="200" cy="40" rx="62" ry="10" style={{ fill: "var(--color-clay)" }} />
      <ellipse cx="200" cy="41" rx="50" ry="7" style={{ fill: "var(--color-night)" }} />
    </svg>
  );
}

export function VesselOutline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 660" className={className} aria-hidden>
      <path d={VESSEL_BODY} fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      <ellipse cx="200" cy="40" rx="62" ry="10" fill="none" stroke="currentColor" strokeWidth="5" />
    </svg>
  );
}
