"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const STAGE_WIDTH = 1920;

/** Fits a 1920 by 1080 stage into a box of any width. */
/** The preview is one picture for a screen reader, so the headings inside it do not join the outline of the page. */
export function ScaledStage({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / STAGE_WIDTH));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} role="img" aria-label={label} className={`still-frame relative aspect-video overflow-hidden ${className}`}>
      {scale !== null && (
        <div className="absolute top-0 left-0 origin-top-left" style={{ scale }}>
          {children}
        </div>
      )}
    </div>
  );
}
