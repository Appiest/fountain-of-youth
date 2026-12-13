"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import type { Beat } from "./deckOrder";

const STORAGE_KEY = "fountain-of-youth:recorded-seconds";
const SHORTEST_BEAT_SECONDS = 0.25;
const LONGEST_BEAT_SECONDS = 12;

type RecordedSeconds = Record<string, number>;

const nothingRecorded: RecordedSeconds = {};
const listeners = new Set<() => void>();
let cache: { raw: string | null; parsed: RecordedSeconds } = { raw: null, parsed: nothingRecorded };

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

function parse(raw: string | null): RecordedSeconds {
  if (raw === null) return nothingRecorded;
  try {
    return JSON.parse(raw) as RecordedSeconds;
  } catch {
    return nothingRecorded;
  }
}

function readRecorded() {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return nothingRecorded;
  }
  if (raw !== cache.raw) cache = { raw, parsed: parse(raw) };
  return cache.parsed;
}

function writeRecorded(recorded: RecordedSeconds | null) {
  try {
    if (recorded === null) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recorded));
  } catch {
    return;
  }
  listeners.forEach((notify) => notify());
}

/**
 * off: the deck plays.
 * armed: the deck waits for the first word. The next forward click starts the clock and does not move the deck.
 * running: each forward click stores the length of the beat that ends.
 */
export type Rehearsal = "off" | "armed" | "running";

/** Beat lengths that the team recorded on this computer. They take the place of the planned lengths. */
export function useRecordedPace() {
  const recorded = useSyncExternalStore(subscribe, readRecorded, () => nothingRecorded);
  const [rehearsal, setRehearsal] = useState<Rehearsal>("off");
  const beatStartedAt = useRef(0);

  const secondsOf = useCallback((beat: Beat) => recorded[beat.id] ?? beat.seconds, [recorded]);

  const toggleRehearsal = useCallback(() => setRehearsal((current) => (current === "off" ? "armed" : "off")), []);

  /** The deck calls this each time a new beat comes on the screen. */
  const markBeatStart = useCallback(() => {
    beatStartedAt.current = performance.now();
  }, []);

  /** Returns true when the click only started the clock. */
  const noteForwardClick = useCallback(
    (endingBeat: Beat) => {
      if (rehearsal === "off") return false;
      if (rehearsal === "armed") {
        markBeatStart();
        setRehearsal("running");
        return true;
      }
      const seconds = (performance.now() - beatStartedAt.current) / 1000;
      const isSpokenBeat = endingBeat.phrase !== null && seconds >= SHORTEST_BEAT_SECONDS && seconds <= LONGEST_BEAT_SECONDS;
      if (isSpokenBeat) writeRecorded({ ...readRecorded(), [endingBeat.id]: Math.round(seconds * 100) / 100 });
      return false;
    },
    [markBeatStart, rehearsal],
  );

  const copyRecorded = useCallback(() => void navigator.clipboard?.writeText(JSON.stringify(readRecorded(), null, 2)), []);
  const forgetRecorded = useCallback(() => writeRecorded(null), []);

  return { rehearsal, recordedCount: Object.keys(recorded).length, secondsOf, toggleRehearsal, markBeatStart, noteForwardClick, copyRecorded, forgetRecorded };
}
