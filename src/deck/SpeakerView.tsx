"use client";

import { ArrowCounterClockwise, CaretLeft, CaretRight, CheckCircle, HourglassMedium, Warning } from "@phosphor-icons/react";
import { useEffect, useReducer, useRef, useState } from "react";
import { talk } from "@/content/beats";
import { BeatFrame } from "./BeatFrame";
import { ScaledStage } from "./ScaledStage";
import { entryAfter, entryAt, orderedBeats, slides, type BeatEntry, type BeatPosition } from "./deckOrder";
import { useKeyBindings } from "./presenterHooks";
import { useDeckChannel } from "./useDeckChannel";

type Clock = { startedAt: number | null; lateBy: number };
type ClockEvent = { type: "arrived"; entry: BeatEntry; at: number } | { type: "restart" };

const idleClock: Clock = { startedAt: null, lateBy: 0 };

/** The clock starts at the first click, which the speaker makes at the planned time of the second beat. */
function reduceClock(clock: Clock, event: ClockEvent): Clock {
  if (event.type === "restart" || event.entry.number === 0) return idleClock;
  const plannedMs = event.entry.beat.time * 1000;
  if (clock.startedAt === null) return { startedAt: event.at - plannedMs, lateBy: 0 };
  return { startedAt: clock.startedAt, lateBy: (event.at - clock.startedAt - plannedMs) / 1000 };
}

function useElapsedSeconds(startedAt: number | null) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (startedAt === null) return;
    const tick = () => setNow(Date.now());
    const timer = window.setInterval(tick, 200);
    return () => window.clearInterval(timer);
  }, [startedAt]);

  return startedAt === null ? 0 : Math.max(0, (now - startedAt) / 1000);
}

function clockText(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

const paceStyles = {
  waiting: { Icon: HourglassMedium, tone: "text-cream/70" },
  onTime: { Icon: CheckCircle, tone: "text-glaze" },
  late: { Icon: Warning, tone: "text-gold-lit" },
};

function paceOf(clock: Clock) {
  if (clock.startedAt === null) return { ...paceStyles.waiting, text: "The clock starts at your first click" };
  const seconds = Math.round(clock.lateBy);
  if (seconds > 0) return { ...paceStyles.late, text: `${seconds} s late` };
  if (seconds < 0) return { ...paceStyles.onTime, text: `${-seconds} s early` };
  return { ...paceStyles.onTime, text: "On time" };
}

const controlClass =
  "flex h-11 items-center gap-2 rounded-xl bg-navy-raised px-4 text-sm font-bold transition-[background-color,scale] duration-150 ease-ui hover:bg-navy active:scale-[0.96]";

/** The script of the section on the screen. Each line is one beat, and the presenter presses → on its first word. A gap divides the scenes, and a name shows where the speaker changes. */
function ScriptLines({ current }: { current: BeatEntry }) {
  const currentLine = useRef<HTMLLIElement>(null);
  const sectionBeats = orderedBeats.filter((entry) => entry.slide.sectionId === current.slide.sectionId);

  useEffect(() => {
    currentLine.current?.scrollIntoView({ block: "nearest" });
  }, [current.number]);

  return (
    <ol className="flex flex-col gap-3">
      {sectionBeats.map(({ beat, step, number }, line) => {
        const isCurrent = number === current.number;
        const startsScene = step === 0;
        const speakerChanges = startsScene || beat.speaker !== sectionBeats[line - 1].beat.speaker;
        return (
          <li
            key={beat.id}
            ref={isCurrent ? currentLine : undefined}
            aria-current={isCurrent ? "step" : undefined}
            className={`grid grid-cols-[3.5rem_1fr] gap-3 text-2xl leading-snug ${startsScene ? "not-first:mt-3" : ""} ${isCurrent ? "" : "opacity-45"}`}
          >
            <span className="pt-1 text-base font-bold text-gold-lit figures-tabular">{clockText(beat.time)}</span>
            <span>
              {speakerChanges && beat.speaker && <b className="mr-2 text-glaze">{beat.speaker}</b>}
              {beat.phrase ?? "Nobody speaks."}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function SpeakerView() {
  const [position, setPosition] = useState<BeatPosition>({ index: 0, step: 0 });
  const [clock, dispatch] = useReducer(reduceClock, idleClock);
  const post = useDeckChannel((message) => {
    if (message.type !== "position") return;
    setPosition({ index: message.index, step: message.step });
    dispatch({ type: "arrived", entry: entryAt(message), at: Date.now() });
  });

  useEffect(() => {
    post({ type: "hello" });
  }, [post]);

  const goNext = () => post({ type: "command", action: "next" });
  const goBack = () => post({ type: "command", action: "back" });
  useKeyBindings({ ArrowRight: goNext, ArrowDown: goNext, PageDown: goNext, " ": goNext, ArrowLeft: goBack, ArrowUp: goBack, PageUp: goBack, Backspace: goBack });

  const entry = entryAt(position);
  const upcoming = entryAfter(entry);
  const elapsed = useElapsedSeconds(clock.startedAt);
  const pace = paceOf(clock);
  const isOver = elapsed > talk.seconds;

  return (
    <main className="grid min-h-screen grid-cols-1 gap-5 bg-navy-deep p-5 text-cream lg:h-screen lg:grid-cols-[minmax(0,1.6fr)_minmax(20rem,1fr)] lg:grid-rows-[auto_minmax(0,1fr)]">
      <ScaledStage label="The slide on screen now" className="rounded-xl lg:col-start-1 lg:row-start-1">
        <BeatFrame entry={entry} live={false} showBeatLabel={false} showAssetTags />
      </ScaledStage>

      <aside aria-label="Timer and next beat" className="flex flex-col gap-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div role="timer" className="flex items-baseline gap-3 figures-tabular">
          <p className={`font-display text-6xl font-bold ${isOver ? "text-gold-lit" : ""}`}>{clockText(elapsed)}</p>
          <p className="text-lg text-cream/70">of {clockText(talk.seconds)}</p>
        </div>
        <p className={`flex items-center gap-2 text-lg font-semibold ${pace.tone}`}>
          <pace.Icon size={24} weight="bold" aria-hidden />
          {pace.text}
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={goBack} className={controlClass}>
            <CaretLeft size={18} weight="bold" aria-hidden />
            Back
          </button>
          <button type="button" onClick={goNext} className={controlClass}>
            Next
            <CaretRight size={18} weight="bold" aria-hidden />
          </button>
          <button type="button" onClick={() => dispatch({ type: "restart" })} className={controlClass}>
            <ArrowCounterClockwise size={18} weight="bold" aria-hidden />
            Restart timer
          </button>
        </div>
        {upcoming && (
          <div>
            <ScaledStage label="The next slide" className="rounded-xl opacity-85">
              <BeatFrame entry={upcoming} live={false} showBeatLabel={false} showAssetTags={false} />
            </ScaledStage>
            <p className="mt-2 text-base text-cream/70">{upcoming.beat.phrase ?? "Nobody speaks."}</p>
          </div>
        )}
      </aside>

      <section className="overflow-auto pr-2 lg:col-start-1 lg:row-start-2">
        <h1 className="mb-4 text-xl font-bold">
          Slide {entry.index + 1} of {slides.length}, beat {entry.step + 1}: {entry.slide.name}
        </h1>
        <ScriptLines current={entry} />
      </section>
    </main>
  );
}
