"use client";

import { useEffect, useRef, useState, type AnimationEvent, type ReactNode, type RefObject } from "react";
import type { BeatEntry } from "./deckOrder";

/** The longest the next slide waits for its pictures before it fades in anyway. */
const DECODE_WAIT_MS = 400;

/** Becomes true once every picture inside the box is decoded, or after the wait runs out, for each new `key`. */
function usePicturesReady(box: RefObject<HTMLDivElement | null>, key: string) {
  const [readyKey, setReadyKey] = useState<string | null>(null);
  useEffect(() => {
    let current = true;
    const pictures = [...(box.current?.querySelectorAll("img") ?? [])];
    const decoded = Promise.all(pictures.map((picture) => picture.decode().catch(() => undefined)));
    const waited = new Promise((resolve) => setTimeout(resolve, DECODE_WAIT_MS));
    void Promise.race([decoded, waited]).then(() => {
      if (current) setReadyKey(key);
    });
    return () => {
      current = false;
    };
  }, [box, key]);
  return readyKey === key;
}

/**
 * When the slide changes, the new slide fades in over the old one, which stays in place until the fade ends.
 * The fade starts once the new slide's pictures are ready, so the screen never shows an empty ground between two slides.
 * Until then the new slide's own animations are held, so they play where they can be seen.
 * Both layers are keyed by slide, so the old one is not redrawn. Each is its own stack, so nothing raised inside the old slide shows through the new one.
 */
export function SlideCrossfade({ entry, render }: { entry: BeatEntry; render: (shown: BeatEntry) => ReactNode }) {
  const [shown, setShown] = useState(entry);
  const [leaving, setLeaving] = useState<BeatEntry | null>(null);
  const incoming = useRef<HTMLDivElement>(null);
  const picturesReady = usePicturesReady(incoming, entry.slide.id);
  if (entry !== shown) {
    if (entry.slide.id !== shown.slide.id) setLeaving(shown);
    setShown(entry);
  }
  const endFade = (event: AnimationEvent) => {
    if (event.target === event.currentTarget) setLeaving(null);
  };
  const fade = leaving ? (picturesReady ? "slide-in" : "slide-waiting opacity-0") : "";
  const layers = leaving && leaving.slide.id !== entry.slide.id ? [leaving, entry] : [entry];
  return (
    <div className="relative">
      {layers.map((layer) =>
        layer === entry ? (
          <div key={layer.slide.id} ref={incoming} className={`relative isolate ${fade}`} onAnimationEnd={endFade}>
            {render(layer)}
          </div>
        ) : (
          <div key={layer.slide.id} aria-hidden inert className="absolute inset-0 isolate">
            {render(layer)}
          </div>
        ),
      )}
    </div>
  );
}
