"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import type { BeatPosition } from "./deckOrder";

type DeckPosition = BeatPosition & { ready: boolean };

/**
 * scene: a click goes to the first beat of the next scene, and the deck makes the other beats of a scene at their set times.
 * beat: each click goes on by one beat.
 */
export type Stride = "scene" | "beat";

type NavigationOptions = {
  stride: Stride;
  /** Runs before a forward click. When it returns true, the click does not move the deck. */
  interceptForward?: () => boolean;
};

const SWIPE_DISTANCE_PX = 60;
const INTERACTIVE_SELECTOR = "a, button, input, [data-interactive]";
const ACTIVATION_KEYS = new Set([" ", "Enter"]);

function clamp(value: number, low: number, high: number) {
  return Math.min(Math.max(value, low), high);
}

function positionFromHash(stepCounts: number[]): BeatPosition {
  const [slidePart, beatPart] = window.location.hash.slice(1).split(".");
  const index = clamp((Number.parseInt(slidePart, 10) || 1) - 1, 0, stepCounts.length - 1);
  const step = clamp((Number.parseInt(beatPart, 10) || 1) - 1, 0, stepCounts[index] - 1);
  return { index, step };
}

function hashFor({ index, step }: BeatPosition) {
  return step === 0 ? `#${index + 1}` : `#${index + 1}.${step + 1}`;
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

function advanceScene(current: DeckPosition, stepCounts: number[]): DeckPosition {
  if (current.index === stepCounts.length - 1) return { ...current, step: lastStep(current.index, stepCounts) };
  return { ...current, index: current.index + 1, step: 0 };
}

/** Back goes to the last beat of the scene before, where nothing is on a timer. */
function retreatScene(current: DeckPosition, stepCounts: number[]): DeckPosition {
  if (current.index === 0) return { ...current, step: 0 };
  return { ...current, index: current.index - 1, step: lastStep(current.index - 1, stepCounts) };
}

const moves = {
  scene: { advance: advanceScene, retreat: retreatScene },
  beat: { advance: advanceBeat, retreat: retreatBeat },
};

function isOnControl(target: EventTarget | null) {
  return target instanceof Element && target.closest(INTERACTIVE_SELECTOR) !== null;
}

function isInMenu(target: EventTarget | null) {
  return target instanceof Element && target.closest("[role=menu]") !== null;
}

function hasModifier(event: KeyboardEvent) {
  return event.metaKey || event.ctrlKey || event.altKey;
}

export function useDeckNavigation(stepCounts: number[], { stride, interceptForward }: NavigationOptions) {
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
      setPosition((current) => moves[stride].advance(current, stepCounts));
    },
    [stepCounts, stride],
  );
  const back = useCallback(() => setPosition((current) => moves[stride].retreat(current, stepCounts)), [stepCounts, stride]);
  /** The timer of a scene uses this. It never leaves the scene. */
  const stepWithinSlide = useCallback(
    () => setPosition((current) => (current.step < lastStep(current.index, stepCounts) ? { ...current, step: current.step + 1 } : current)),
    [stepCounts],
  );
  const goToSlide = useCallback((index: number) => setPosition((current) => ({ ...current, index, step: 0 })), []);

  useEffect(() => {
    const followHash = () => setPosition({ ...positionFromHash(stepCounts), ready: true });
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, [stepCounts]);

  useEffect(() => {
    if (!position.ready) return;
    window.history.replaceState(null, "", hashFor(position));
  }, [position]);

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
      if (!action || hasModifier(event) || isInMenu(event.target)) return;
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

  return { ...position, next, back, stepWithinSlide, goToSlide, holdAdvance, handlePointerDown, handlePointerUp, handleContextMenu };
}
