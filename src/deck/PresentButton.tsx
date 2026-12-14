"use client";

import { Play } from "@phosphor-icons/react";
import { useState } from "react";

/**
 * Puts the deck in present mode: full screen, with nothing but the slides. It shows while the pointer moves or rests on it. Hidden, it still notices the pointer, so it appears as the pointer reaches it. The deck drops it once it is full screen.
 * F does the same, and Esc leaves full screen.
 */
export function PresentButton({ shown, onPresent }: { shown: boolean; onPresent: () => void }) {
  const [pointerOn, setPointerOn] = useState(false);
  const visible = shown || pointerOn;
  return (
    <button
      type="button"
      data-interactive
      onClick={onPresent}
      onPointerEnter={() => setPointerOn(true)}
      onPointerLeave={() => setPointerOn(false)}
      aria-label="Present full screen (F)"
      tabIndex={visible ? 0 : -1}
      className={`fixed right-4 bottom-4 flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-navy px-5 text-base font-bold text-cream-raised shadow-float transition-[opacity,background-color,scale] duration-200 ease-ui hover:bg-navy-raised active:scale-[0.96] ${visible ? "opacity-100" : "opacity-0"}`}
    >
      <Play size={18} weight="fill" aria-hidden />
      Present
    </button>
  );
}
