"use client";

import { Record as RecordIcon } from "@phosphor-icons/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { BeatFrame } from "./BeatFrame";
import { NotesBox } from "./NotesBox";
import { openPrintView, openSpeakerView, type DeckActions } from "./deckActions";
import { DeckHoldContext } from "./deckHold";
import { entryAt, isLastBeatOfSlide, slides, stepCounts, type BeatEntry, type BeatPosition } from "./deckOrder";
import { preloadImage, preloadVideo } from "./mediaCache";
import { toggleFullscreen, useIdleCursor, useKeyBindings, useStageScale } from "./presenterHooks";
import { useDeckChannel } from "./useDeckChannel";
import { useDeckNavigation, type Stride } from "./useDeckNavigation";
import { usePersistedFlag } from "./usePersistedFlag";
import { useRecordedPace, type Rehearsal } from "./useRecordedPace";
import { assetsOf } from "./visuals";

const VIDEO_FILE = /\.(mp4|webm|mov)$/;

function usePreloadedMedia() {
  useEffect(() => {
    const paths = new Set(slides.flatMap((slide) => assetsOf(slide.visual)).flatMap((asset) => asset.src ?? []));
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

/** After a click starts a scene, the deck makes the other beats of that scene at their set times. The last beat waits for the next click. */
function useTimedBeats(isOn: boolean, entry: BeatEntry, seconds: number, stepWithinSlide: () => void) {
  useEffect(() => {
    if (!isOn || isLastBeatOfSlide(entry) || seconds <= 0) return;
    const timer = window.setTimeout(stepWithinSlide, seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [isOn, entry, seconds, stepWithinSlide]);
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

const rehearsalLines: Record<Exclude<Rehearsal, "off">, string> = {
  armed: "Press → on your first word",
  running: "Recording. Press → on the first word of each beat, and R at the end.",
};

function RehearsalStatus({ rehearsal }: { rehearsal: Rehearsal }) {
  if (rehearsal === "off") return null;
  return (
    <p role="status" className="fixed top-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-cream-raised py-2 pr-5 pl-3.5 text-base font-semibold text-navy shadow-float">
      <RecordIcon size={22} weight="fill" aria-hidden className={rehearsal === "running" ? "text-red" : "text-navy/40"} />
      {rehearsalLines[rehearsal]}
    </p>
  );
}

/** Joins the navigation, the timer of a scene and the rehearsal recorder. */
function useDeckDrive(timedBeatsOn: boolean) {
  const { rehearsal, secondsOf, toggleRehearsal, markBeatStart, noteForwardClick, copyRecorded, forgetRecorded } = useRecordedPace();
  const stride: Stride = timedBeatsOn && rehearsal === "off" ? "scene" : "beat";
  const onScreen = useRef<BeatEntry | null>(null);
  const navigation = useDeckNavigation(stepCounts, {
    stride,
    interceptForward: () => (onScreen.current ? noteForwardClick(onScreen.current.beat) : false),
  });
  const { index, step, ready, started, waitingForStart, stepWithinSlide, goToSlide } = navigation;
  const entry = entryAt({ index, step });
  const seconds = waitingForStart ? 0 : secondsOf(entry.beat);

  useEffect(() => {
    onScreen.current = entry;
    markBeatStart();
  }, [entry, markBeatStart]);

  useTimedBeats(ready && started && stride === "scene", entry, seconds, stepWithinSlide);

  const startOrStopRehearsal = () => {
    if (rehearsal === "off") goToSlide(0);
    toggleRehearsal();
  };

  return { ...navigation, entry, seconds, rehearsal, startOrStopRehearsal, copyRecorded, forgetRecorded };
}

export function Deck() {
  const [beatLabelOn, toggleBeatLabel] = usePersistedFlag("fountain-of-youth:beat-label", true);
  const [assetTagsOn, toggleAssetTags] = usePersistedFlag("fountain-of-youth:asset-tags", true);
  const [timedBeatsOn, toggleTimedBeats] = usePersistedFlag("fountain-of-youth:timed-beats", true);
  const drive = useDeckDrive(timedBeatsOn);
  const { index, step, ready, entry, seconds, rehearsal, next, back, holdAdvance, handlePointerDown, handlePointerUp, handleContextMenu } = drive;
  const { panel, toggleNotes, toggleFacts, toggleMenu, closeMenu, escape } = useNotesPanel();
  const cursorIsIdle = useIdleCursor();
  const scale = useStageScale();

  usePreloadedMedia();
  useSpeakerViewSync({ index, step }, next, back);

  const actions: DeckActions = {
    next: () => next(),
    back,
    skipVideo: () => next(true),
    timedBeats: toggleTimedBeats,
    rehearse: drive.startOrStopRehearsal,
    copyTimes: drive.copyRecorded,
    forgetTimes: drive.forgetRecorded,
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
    t: actions.timedBeats,
    r: actions.rehearse,
    Escape: escape,
  });

  return (
    <DeckHoldContext value={holdAdvance}>
      <main
        aria-roledescription="slide deck"
        className={`fixed inset-0 flex items-center justify-center overflow-hidden bg-navy-deep touch-pinch-zoom select-none ${cursorIsIdle && !panel.notes ? "cursor-none" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onContextMenu={handleContextMenu}
      >
        <div className="shrink-0" style={{ scale: scale ?? 1, opacity: scale === null || !ready ? 0 : 1 }}>
          {ready && (
            <section key={entry.slide.id} aria-label={`Slide ${index + 1} of ${slides.length}, beat ${step + 1}: ${entry.slide.name}`}>
              <BeatFrame entry={entry} live seconds={seconds} showBeatLabel={beatLabelOn || panel.notes} showAssetTags={assetTagsOn} />
            </section>
          )}
        </div>
        <RehearsalStatus rehearsal={rehearsal} />
        <NotesBox
          open={panel.notes}
          menuOpen={panel.menu}
          factsOpen={panel.facts}
          entry={entry}
          switches={{ timedBeats: timedBeatsOn, rehearse: rehearsal !== "off", beatLabel: beatLabelOn, assetTags: assetTagsOn }}
          actions={actions}
          onToggleMenu={toggleMenu}
          onCloseMenu={closeMenu}
        />
      </main>
    </DeckHoldContext>
  );
}
