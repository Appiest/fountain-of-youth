"use client";

import { useEffect, useRef, useState } from "react";

export function toggleFullscreen() {
  if (document.fullscreenElement) {
    void document.exitFullscreen();
    return;
  }
  void document.documentElement.requestFullscreen({ navigationUI: "hide" });
}

/** True while the deck fills the screen. */
export function useIsFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  useEffect(() => {
    const update = () => setIsFullscreen(document.fullscreenElement !== null);
    update();
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);
  return isFullscreen;
}

export type KeyBindings = Record<string, () => void>;

/** True while the person types in a text field, where a key is a letter and not a deck command. */
export function isTyping(target: EventTarget | null) {
  return target instanceof Element && target.closest("textarea, input, select, [contenteditable]") !== null;
}

export function useKeyBindings(bindings: KeyBindings) {
  const latest = useRef(bindings);

  useEffect(() => {
    latest.current = bindings;
  });

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const action = latest.current[event.key] ?? latest.current[event.key.toLowerCase()];
      if (!action || event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) return;
      event.preventDefault();
      action();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
}

const CURSOR_IDLE_MS = 1600;

export function useIdleCursor() {
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    let timer = window.setTimeout(() => setIsIdle(true), CURSOR_IDLE_MS);

    function wake() {
      setIsIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIsIdle(true), CURSOR_IDLE_MS);
    }

    window.addEventListener("pointermove", wake);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", wake);
    };
  }, []);

  return isIdle;
}

const STAGE = { width: 1920, height: 1080 };

export function useStageScale() {
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const measure = () => setScale(Math.min(window.innerWidth / STAGE.width, window.innerHeight / STAGE.height));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return scale;
}
