"use client";

import { Record as RecordIcon } from "@phosphor-icons/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BeatFrame } from "./BeatFrame";
import { NotesBox } from "./NotesBox";
import { SlideCrossfade } from "./SlideCrossfade";
import { openPrintView, openRecentChanges, openSpeakerView, type DeckActions } from "./deckActions";
import { DeckHoldContext } from "./deckHold";
import { entryAt, slides, stepCounts, type BeatEntry, type BeatPosition } from "./deckOrder";
import { FeedbackCard } from "./feedback/FeedbackCard";
import { useReviewKey } from "./feedback/useReviewKey";
import { preloadImage, preloadVideo } from "./mediaCache";
import { toggleFullscreen, useIdleCursor, useKeyBindings, useStageScale } from "./presenterHooks";
import { useDeckChannel } from "./useDeckChannel";
import { useDeckNavigation } from "./useDeckNavigation";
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

/** The Feedback card of a review link. On the plain link there is no key, so the card never opens. */
function useFeedbackCard() {
  const reviewKey = useReviewKey();
  const reviewing = reviewKey !== "";
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(reviewing), [reviewing]);
  const hide = useCallback(() => setOpen(false), []);
  return { reviewKey, reviewing, open, show, hide };
}

/** Joins the navigation and the rehearsal recorder. Each beat waits for a key or a click: the deck never goes on by itself. */
function useDeckDrive() {
  const { rehearsal, secondsOf, toggleRehearsal, markBeatStart, noteForwardClick, copyRecorded, forgetRecorded } = useRecordedPace();
  const onScreen = useRef<BeatEntry | null>(null);
  const navigation = useDeckNavigation(stepCounts, {
    interceptForward: () => (onScreen.current ? noteForwardClick(onScreen.current.beat) : false),
  });
  const { index, step, goToSlide } = navigation;
  const entry = entryAt({ index, step });
  const seconds = secondsOf(entry.beat);

  useEffect(() => {
    onScreen.current = entry;
    markBeatStart();
  }, [entry, markBeatStart]);

  const startOrStopRehearsal = () => {
    if (rehearsal === "off") goToSlide(0);
    toggleRehearsal();
  };

  return { ...navigation, entry, seconds, rehearsal, startOrStopRehearsal, copyRecorded, forgetRecorded };
}

export function Deck() {
  const [beatLabelOn, toggleBeatLabel] = usePersistedFlag("fountain-of-youth:beat-label-v2", false);
  const [assetTagsOn, toggleAssetTags] = usePersistedFlag("fountain-of-youth:asset-tags-v2", false);
  const feedbackCard = useFeedbackCard();
  const drive = useDeckDrive();
  const { index, step, ready, entry, rehearsal, next, back, holdAdvance, handlePointerDown, handlePointerUp, handleContextMenu } = drive;
  const { panel, toggleNotes, toggleFacts, toggleMenu, closeMenu, escape } = useNotesPanel();
  const cursorIsIdle = useIdleCursor();
  const scale = useStageScale();

  usePreloadedMedia();
  useSpeakerViewSync({ index, step }, next, back);

  const actions: DeckActions = {
    next: () => next(),
    back,
    skipVideo: () => next(true),
    rehearse: drive.startOrStopRehearsal,
    copyTimes: drive.copyRecorded,
    forgetTimes: drive.forgetRecorded,
    fullScreen: toggleFullscreen,
    speakerView: openSpeakerView,
    facts: toggleFacts,
    beatLabel: toggleBeatLabel,
    assetTags: toggleAssetTags,
    print: openPrintView,
    feedback: feedbackCard.show,
    recentChanges: openRecentChanges,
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
    r: actions.rehearse,
    c: actions.feedback,
    Escape: feedbackCard.open ? feedbackCard.hide : escape,
  });

  return (
    <DeckHoldContext value={holdAdvance}>
      <main
        aria-roledescription="slide deck"
        className={`fixed inset-0 flex items-center justify-center overflow-hidden bg-navy-deep touch-pinch-zoom select-none ${cursorIsIdle && !panel.notes && !feedbackCard.open ? "cursor-none" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onContextMenu={handleContextMenu}
      >
        <div className="shrink-0" style={{ scale: scale ?? 1, opacity: scale === null || !ready ? 0 : 1 }}>
          {ready && (
            <SlideCrossfade
              entry={entry}
              render={(shown) => (
                <section aria-label={`Slide ${shown.index + 1} of ${slides.length}, beat ${shown.step + 1}: ${shown.slide.name}`}>
                  <BeatFrame entry={shown} live showBeatLabel={beatLabelOn} beatLabelRaised={feedbackCard.reviewing} showAssetTags={assetTagsOn} />
                </section>
              )}
            />
          )}
        </div>
        <RehearsalStatus rehearsal={rehearsal} />
        <NotesBox
          open={panel.notes}
          menuOpen={panel.menu}
          factsOpen={panel.facts}
          entry={entry}
          switches={{ rehearse: rehearsal !== "off", beatLabel: beatLabelOn, assetTags: assetTagsOn }}
          actions={actions}
          reviewing={feedbackCard.reviewing}
          onToggleMenu={toggleMenu}
          onCloseMenu={closeMenu}
        />
        <FeedbackCard open={feedbackCard.open} entry={entry} reviewKey={feedbackCard.reviewKey} onOpen={feedbackCard.show} onClose={feedbackCard.hide} />
      </main>
    </DeckHoldContext>
  );
}
