"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { slides } from "@/content/beats";
import { BeatFrame } from "./BeatFrame";
import { NotesBox } from "./NotesBox";
import { openPrintView, openSpeakerView, type DeckActions } from "./deckActions";
import { DeckHoldContext } from "./deckHold";
import { entryAt, orderedBeats, stepCounts, type BeatPosition } from "./deckOrder";
import { preloadImage, preloadVideo } from "./mediaCache";
import { toggleFullscreen, useIdleCursor, useKeyBindings, useStageScale } from "./presenterHooks";
import { useDeckChannel } from "./useDeckChannel";
import { useDeckNavigation } from "./useDeckNavigation";
import { usePersistedFlag } from "./usePersistedFlag";
import { assetsOf } from "./visuals";

const VIDEO_FILE = /\.(mp4|webm|mov)$/;

function usePreloadedMedia() {
  useEffect(() => {
    const paths = new Set(orderedBeats.flatMap(({ beat }) => assetsOf(beat.visual)).flatMap((asset) => asset.src ?? []));
    paths.forEach((path) => (VIDEO_FILE.test(path) ? void preloadVideo(path) : preloadImage(path)));
  }, []);
}

function useSpeakerViewSync(position: BeatPosition, next: () => void, back: () => void) {
  const latest = useRef(position);
  const post = useDeckChannel((message, reply) => {
    if (message.type === "hello") reply({ type: "position", ...latest.current });
    if (message.type === "command") (message.action === "next" ? next : back)();
  });

  useEffect(() => {
    latest.current = { index: position.index, step: position.step };
    post({ type: "position", ...latest.current });
  }, [position.index, position.step, post]);
}

type Panel = { notes: boolean; facts: boolean; menu: boolean };

const closedPanel: Panel = { notes: false, facts: false, menu: false };

function useNotesPanel() {
  const [panel, setPanel] = useState(closedPanel);
  return useMemo(
    () => ({
      panel,
      toggleNotes: () => setPanel((current) => (current.notes ? closedPanel : { ...closedPanel, notes: true })),
      toggleFacts: () => setPanel((current) => ({ notes: true, facts: !(current.notes && current.facts), menu: false })),
      toggleMenu: () => setPanel((current) => ({ ...current, menu: !current.menu })),
      closeMenu: () => setPanel((current) => ({ ...current, menu: false })),
      escape: () => setPanel((current) => (current.menu ? { ...current, menu: false } : closedPanel)),
    }),
    [panel],
  );
}

export function Deck() {
  const { index, step, ready, next, back, holdAdvance, handlePointerDown, handlePointerUp, handleContextMenu } = useDeckNavigation(stepCounts);
  const entry = entryAt({ index, step });
  const { panel, toggleNotes, toggleFacts, toggleMenu, closeMenu, escape } = useNotesPanel();
  const [beatLabelOn, toggleBeatLabel] = usePersistedFlag("fountain-of-youth:beat-label", true);
  const [assetTagsOn, toggleAssetTags] = usePersistedFlag("fountain-of-youth:asset-tags", true);
  const cursorIsIdle = useIdleCursor();
  const scale = useStageScale();

  usePreloadedMedia();
  useSpeakerViewSync({ index, step }, next, back);

  const actions: DeckActions = {
    next: () => next(),
    back,
    skipVideo: () => next(true),
    fullScreen: toggleFullscreen,
    speakerView: openSpeakerView,
    facts: toggleFacts,
    beatLabel: toggleBeatLabel,
    assetTags: toggleAssetTags,
    print: openPrintView,
    notes: toggleNotes,
  };

  useKeyBindings({
    n: actions.notes,
    f: actions.fullScreen,
    b: actions.beatLabel,
    d: actions.facts,
    s: actions.speakerView,
    p: actions.print,
    a: actions.assetTags,
    Escape: escape,
  });

  return (
    <DeckHoldContext value={holdAdvance}>
      <main
        aria-roledescription="slide deck"
        className={`fixed inset-0 flex items-center justify-center overflow-hidden bg-night touch-pinch-zoom select-none ${cursorIsIdle && !panel.notes ? "cursor-none" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onContextMenu={handleContextMenu}
      >
        <div className="shrink-0" style={{ scale: scale ?? 1, opacity: scale === null || !ready ? 0 : 1 }}>
          {ready && (
            <section key={entry.beat.id} aria-label={`Slide ${index + 1} of ${slides.length}, beat ${step + 1}: ${entry.slide.name}`}>
              <BeatFrame entry={entry} live showBeatLabel={beatLabelOn || panel.notes} showAssetTags={assetTagsOn} />
            </section>
          )}
        </div>
        <NotesBox
          open={panel.notes}
          menuOpen={panel.menu}
          factsOpen={panel.facts}
          entry={entry}
          actions={actions}
          onToggleMenu={toggleMenu}
          onCloseMenu={closeMenu}
        />
      </main>
    </DeckHoldContext>
  );
}
