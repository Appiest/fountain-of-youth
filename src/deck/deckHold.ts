"use client";

import { createContext, useContext } from "react";

type ReleaseHold = () => void;

/** A beat that must play to its end (the social ad) holds the deck so that a forward click cannot cut it short. */
export const DeckHoldContext = createContext<() => ReleaseHold>(() => () => undefined);

export function useDeckHold() {
  return useContext(DeckHoldContext);
}
