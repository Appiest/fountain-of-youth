"use client";

import { CheckCircle, Microphone, NotePencil, PaperPlaneRight, X } from "@phosphor-icons/react";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import type { BeatEntry } from "../deckOrder";
import { appendSpoken } from "./dictation";
import { listedDetails, NOTE_MAX_CHARACTERS, personalDetailsIn, type PersonalDetail } from "./feedbackRules";
import { sendNote } from "./sendNote";
import { useDictation } from "./useDictation";

const CLOSE_AFTER_SENT_MS = 4000;
const CORNER = "fixed right-4 bottom-4 z-30 cursor-auto select-text print:hidden";
const pressable = "transition-[scale,background-color] duration-150 ease-ui active:scale-[0.96]";

/** editing: the writer types. checking: the note may hold a personal detail. sending: on its way. sent: Claude Code has it. */
type Status = "editing" | "checking" | "sending" | "sent";

/** The note and its way to Claude Code. The draft stays when the card closes. */
function useNote(entry: BeatEntry, reviewKey: string, stopDictation: () => void) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>("editing");
  const [details, setDetails] = useState<PersonalDetail[]>([]);
  const [error, setError] = useState<string | null>(null);

  function edit(next: string) {
    setText(next);
    setError(null);
    if (status === "checking") setStatus("editing");
  }

  async function send(skipCheck: boolean) {
    stopDictation();
    setError(null);
    const found = personalDetailsIn(text);
    if (!skipCheck && found.length > 0) {
      setDetails(found);
      setStatus("checking");
      return;
    }
    setStatus("sending");
    try {
      await sendNote(entry, reviewKey, text.trim());
      setText("");
      setStatus("sent");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong. Try again.");
      setStatus("editing");
    }
  }

  const addSpokenWords = useCallback((words: string) => setText((current) => appendSpoken(current, words)), []);
  const hasWords = text.trim() !== "";

  return { text, hasWords, edit, addSpokenWords, status, setStatus, details, error, send };
}

type Note = ReturnType<typeof useNote>;
type Dictation = ReturnType<typeof useDictation>;

function MicButton({ listening, start, stop }: Pick<Dictation, "listening" | "start" | "stop">) {
  return (
    <button
      type="button"
      onClick={listening ? stop : start}
      aria-pressed={listening}
      aria-label={listening ? "Stop speaking" : "Speak instead of typing"}
      title={listening ? "Stop" : "Speak"}
      className={`relative grid size-11 shrink-0 place-items-center rounded-full ${pressable} ${listening ? "bg-navy text-cream-raised" : "bg-cream-sunken text-navy hover:bg-cream"}`}
    >
      {listening && <span aria-hidden className="absolute inset-0 rounded-full bg-gold-lit/60 motion-safe:animate-ping" />}
      <Microphone size={20} weight="bold" aria-hidden className="relative" />
    </button>
  );
}

function SentNote() {
  return (
    <div role="status" className="flex items-center gap-3 py-5">
      <CheckCircle size={28} weight="fill" aria-hidden className="shrink-0 text-navy" />
      <p className="text-base font-bold">
        Sent to Claude Code
        <span className="block text-sm font-normal text-pretty">The deck changes in a few minutes. Reload to see it.</span>
      </p>
    </div>
  );
}

function Problem({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="px-1 text-sm font-medium text-red">
      {message}
    </p>
  );
}

function PersonalDetailCheck({ note }: { note: Note }) {
  if (note.status !== "checking") return null;
  return (
    <p role="alert" className="text-sm">
      This may contain {listedDetails(note.details)}. Please check it, or{" "}
      <button type="button" className="font-bold underline underline-offset-2" onClick={() => void note.send(true)}>
        send anyway
      </button>
      .
    </p>
  );
}

type NoteFormProps = { note: Note; dictation: Dictation; textBox: RefObject<HTMLTextAreaElement | null>; textBoxId: string };

function NoteForm({ note, dictation, textBox, textBoxId }: NoteFormProps) {
  return (
    <>
      <div className="flex flex-col gap-1">
        <label htmlFor={textBoxId} className="sr-only">
          A few words
        </label>
        <textarea
          id={textBoxId}
          ref={textBox}
          rows={3}
          maxLength={NOTE_MAX_CHARACTERS}
          placeholder={dictation.listening ? "Listening…" : "What should change, or what works?"}
          value={note.text}
          onChange={(event) => note.edit(event.target.value)}
          className="block max-h-48 min-h-20 w-full resize-none field-sizing-content rounded-lg bg-cream-sunken px-3 py-2 text-base placeholder:text-navy/65"
        />
        {dictation.guess && <p className="px-1 text-sm italic">{dictation.guess}…</p>}
        <Problem message={dictation.problem} />
      </div>
      <PersonalDetailCheck note={note} />
      <Problem message={note.error} />
      <div className="flex items-center gap-2">
        {dictation.supported && <MicButton listening={dictation.listening} start={dictation.start} stop={dictation.stop} />}
        <span className="flex-1 text-sm text-balance">Claude Code makes the change.</span>
        <button
          type="button"
          onClick={() => void note.send(false)}
          disabled={!note.hasWords || note.status !== "editing"}
          className={`flex min-h-11 items-center gap-2 rounded-full bg-navy px-4 text-base font-bold text-cream-raised disabled:opacity-40 ${pressable}`}
        >
          <PaperPlaneRight size={20} weight="bold" aria-hidden />
          {note.status === "sending" ? "Sending…" : "Send"}
        </button>
      </div>
    </>
  );
}

type OpenButtonProps = { button: RefObject<HTMLButtonElement | null>; draftKept: boolean; onOpen: () => void };

function OpenButton({ button, draftKept, onOpen }: OpenButtonProps) {
  return (
    <button ref={button} type="button" data-interactive onClick={onOpen} className={`${CORNER} flex min-h-11 items-center gap-2 rounded-full bg-cream-raised px-4 text-base font-bold text-navy shadow-float hover:bg-cream ${pressable}`}>
      <NotePencil size={20} weight="bold" aria-hidden />
      Feedback
      {draftKept && <span role="img" aria-label="(draft kept)" className="size-2 rounded-full bg-gold-lit" />}
    </button>
  );
}

type FeedbackCardProps = {
  open: boolean;
  entry: BeatEntry;
  /** The key of the review link. Empty on the plain link, where the audience sees no Feedback button. */
  reviewKey: string;
  onOpen: () => void;
  onClose: () => void;
};

function focusAtEnd(textBox: HTMLTextAreaElement | null) {
  if (!textBox) return;
  textBox.focus();
  textBox.setSelectionRange(textBox.value.length, textBox.value.length);
}

/** Puts the text field in focus when the card opens, with the caret after a kept draft, and the Feedback button in focus when it closes. */
function useFocusOnOpenAndClose(open: boolean, canType: boolean) {
  const textBox = useRef<HTMLTextAreaElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open && canType) focusAtEnd(textBox.current);
    if (!open && wasOpen.current) openButton.current?.focus();
    wasOpen.current = open;
  }, [open, canType]);

  return { textBox, openButton };
}

function ReviewCard({ open, entry, reviewKey, onOpen, onClose }: FeedbackCardProps) {
  const headingId = useId();
  const speak = useRef<(words: string) => void>(() => undefined);
  const dictation = useDictation(useCallback((words: string) => speak.current(words), []));
  const note = useNote(entry, reviewKey, dictation.stop);
  const { status, setStatus, addSpokenWords } = note;
  const { textBox, openButton } = useFocusOnOpenAndClose(open, status === "editing");
  const stopDictation = dictation.stop;

  useEffect(() => {
    speak.current = addSpokenWords;
  }, [addSpokenWords]);

  useEffect(() => {
    if (!open) stopDictation();
  }, [open, stopDictation]);

  useEffect(() => {
    if (status !== "sent") return;
    const timer = window.setTimeout(() => {
      setStatus("editing");
      onClose();
    }, CLOSE_AFTER_SENT_MS);
    return () => window.clearTimeout(timer);
  }, [status, setStatus, onClose]);

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
    }
    const sendKeys = event.key === "Enter" && (event.metaKey || event.ctrlKey);
    if (sendKeys && note.hasWords) void note.send(false);
  }

  if (!open) return <OpenButton button={openButton} draftKept={note.hasWords} onOpen={onOpen} />;

  return (
    <section aria-labelledby={headingId} data-interactive onKeyDown={handleKeyDown} className={`${CORNER} flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3 rounded-[14px] bg-cream-raised p-4 text-navy shadow-float`}>
      <div className="flex items-start justify-between gap-2">
        <h2 id={headingId} className="text-base font-bold">
          Feedback
          <span className="block text-sm font-medium">
            Slide {entry.index + 1}, beat {entry.step + 1}
          </span>
        </h2>
        <button type="button" onClick={onClose} aria-label="Close feedback" className={`-m-2 grid size-11 place-items-center rounded-full hover:bg-cream-sunken ${pressable}`}>
          <X size={20} weight="bold" aria-hidden />
        </button>
      </div>
      {status === "sent" ? <SentNote /> : <NoteForm note={note} dictation={dictation} textBox={textBox} textBoxId={`${headingId}-text`} />}
    </section>
  );
}

/** The Feedback button in the bottom-right corner of a review link, and the small card it opens in the same corner. */
export function FeedbackCard(props: FeedbackCardProps) {
  return props.reviewKey === "" ? null : <ReviewCard {...props} />;
}
