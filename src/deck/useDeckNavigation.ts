"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import type { BeatPosition } from "./deckOrder";
import { isTyping } from "./presenterHooks";

type DeckPosition = BeatPosition & { ready: boolean };

type NavigationOptions = {
  /** Runs before a forward click. When it returns true, the click does not move the deck. */
  interceptForward?: () => boolean;
  /** The number of the first slide in the address: 0 when the deck starts with a cover, 1 when it does not. */
  firstSlideNumber?: number;
};

const SWIPE_DISTANCE_PX = 60;
const INTERACTIVE_SELECTOR = "a, button, input, [data-interactive]";
const ACTIVATION_KEYS = new Set([" ", "Enter"]);

function clamp(value: number, low: number, high: number) {
  return Math.min(Math.max(value, low), high);
}

function positionFromHash(stepCounts: number[], firstSlideNumber: number): BeatPosition {
  const [slidePart, beatPart] = window.location.hash.slice(1).split(".");
  const slideNumber = Number.parseInt(slidePart, 10);
  const index = Number.isNaN(slideNumber) ? 0 : clamp(slideNumber - firstSlideNumber, 0, stepCounts.length - 1);
  const step = clamp((Number.parseInt(beatPart, 10) || 1) - 1, 0, stepCounts[index] - 1);
  return { index, step };
}

function hashFor({ index, step }: BeatPosition, firstSlideNumber: number) {
  const slideNumber = index + firstSlideNumber;
  return step === 0 ? `#${slideNumber}` : `#${slideNumber}.${step + 1}`;
}

function lastStep(index: number, stepCounts: number[]) {
  return stepCounts[index] - 1;
}

function advanceBeat(current: DeckPosition, stepCounts: number[]): DeckPosition {
  if (current.step < lastStep(current.index, stepCounts)) return { ...current, step: current.step + 1 };
  if (current.index === stepCounts.length - 1) return current;
  return { ...current, index: current.index + 1, step: 0 };
}

function retreatBeat(current: DeckPosition, stepCounts: number[]): DeckPosition {
  if (current.step > 0) return { ...current, step: current.step - 1 };
  if (current.index === 0) return current;
  return { ...current, index: current.index - 1, step: lastStep(current.index - 1, stepCounts) };
}

function isOnControl(target: EventTarget | null) {
  return target instanceof Element && target.closest(INTERACTIVE_SELECTOR) !== null;
}

function isInMenu(target: EventTarget | null) {
  return target instanceof Element && target.closest("[role=menu]") !== null;
}

function hasModifier(event: KeyboardEvent) {
  return event.metaKey || event.ctrlKey || event.altKey;
}

export function useDeckNavigation(stepCounts: number[], { interceptForward, firstSlideNumber = 1 }: NavigationOptions) {
  const [position, setPosition] = useState<DeckPosition>({ index: 0, step: 0, ready: false });
  const pointerStart = useRef<number | null>(null);
  const holds = useRef(0);
  const intercept = useRef(interceptForward);

  useEffect(() => {
    intercept.current = interceptForward;
  });

  const holdAdvance = useCallback(() => {
    holds.current += 1;
    let released = false;
    return () => {
      if (released) return;
      released = true;
      holds.current -= 1;
    };
  }, []);

  const next = useCallback(
    (force = false) => {
      if (holds.current > 0 && !force) return;
      if (intercept.current?.()) return;
      setPosition((current) => advanceBeat(current, stepCounts));
    },
    [stepCounts],
  );
  const back = useCallback(() => setPosition((current) => retreatBeat(current, stepCounts)), [stepCounts]);
  const goToSlide = useCallback((index: number) => setPosition((current) => ({ ...current, index, step: 0 })), []);

  useEffect(() => {
    const followHash = () => setPosition({ ...positionFromHash(stepCounts, firstSlideNumber), ready: true });
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [stepCounts, firstSlideNumber]);

  useEffect(() => {
    if (!position.ready) return;
    window.history.replaceState(null, "", hashFor(position, firstSlideNumber));
  }, [position, firstSlideNumber]);

  useEffect(() => {
    const forward = (event: KeyboardEvent) => next(event.shiftKey);
    const actions: Record<string, (event: KeyboardEvent) => void> = {
      ArrowRight: forward,
      ArrowDown: forward,
      PageDown: forward,
      " ": forward,
      Enter: forward,
      ArrowLeft: back,
      ArrowUp: back,
      PageUp: back,
      Backspace: back,
      Home: () => goToSlide(0),
      End: () => goToSlide(stepCounts.length - 1),
    };

    function handleKeyDown(event: KeyboardEvent) {
      const action = actions[event.key];
      if (!action || event.repeat || hasModifier(event) || isInMenu(event.target) || isTyping(event.target)) return;
      if (ACTIVATION_KEYS.has(event.key) && isOnControl(event.target)) return;
      event.preventDefault();
      action(event);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [back, goToSlide, next, stepCounts]);

  const handlePointerDown = useCallback((event: PointerEvent) => {
    pointerStart.current = event.button === 0 && !isOnControl(event.target) ? event.clientX : null;
  }, []);

  const handlePointerUp = useCallback(
    (event: PointerEvent) => {
      const startX = pointerStart.current;
      pointerStart.current = null;
      if (startX === null) return;
      const travel = event.clientX - startX;
      const swipedBack = Math.abs(travel) >= SWIPE_DISTANCE_PX && travel > 0;
      if (swipedBack) back();
      else next();
    },
    [back, next],
  );

  const handleContextMenu = useCallback(
    (event: MouseEvent) => {
      if (isOnControl(event.target)) return;
      event.preventDefault();
      back();
    },
    [back],
  );

  return { ...position, next, back, goToSlide, holdAdvance, handlePointerDown, handlePointerUp, handleContextMenu };
}
