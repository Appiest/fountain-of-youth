import { sections, talk } from "@/content/beats";
import { rehearsedSeconds } from "@/content/pace";
import type { Fact, Scene, TeamMember } from "@/content/types";

/** One phrase of the talk and the person who says it. `seconds` is its planned length and `time` is the planned second at which it starts. */
export type Beat = { id: string; phrase: string | null; speaker: TeamMember | null; seconds: number; time: number };

/** A slide is one scene: one layout that stays on the screen while its beats change parts of it. */
export type Slide = Scene & { sectionId: string; name: string; facts: Fact[] };

export type BeatPosition = { index: number; step: number };

export type BeatEntry = BeatPosition & { beat: Beat; slide: Slide; number: number };

/** A beat of one or two words still needs the time of a short breath. */
const SHORTEST_BEAT_WORDS = 2.5;

export const slides: Slide[] = sections.flatMap((section) => section.scenes.map((scene) => ({ ...scene, sectionId: section.id, name: section.name, facts: section.facts })));

function silentSeconds(scene: Scene) {
  return scene.visual.kind === "video" ? scene.visual.video.seconds : 0;
}

function wordWeight(phrase: string) {
  return Math.max(SHORTEST_BEAT_WORDS, phrase.trim().split(/\s+/).length);
}

function sum(numbers: number[]) {
  return numbers.reduce((total, value) => total + value, 0);
}

/** Until the team records real times, the spoken seconds of the talk are shared between the beats in proportion to their words. */
const secondsForEachWord = (() => {
  const phrases = slides.flatMap((slide) => slide.beats).filter((phrase) => phrase !== null);
  const spokenSeconds = talk.seconds - sum(slides.map(silentSeconds));
  return spokenSeconds / sum(phrases.map(wordWeight));
})();

function plannedSeconds(scene: Scene, phrase: string | null, id: string) {
  if (phrase === null) return silentSeconds(scene);
  return rehearsedSeconds[id] ?? wordWeight(phrase) * secondsForEachWord;
}

function speakerOf(scene: Scene, step: number) {
  if (scene.beats[step] === null) return null;
  return Array.isArray(scene.speaker) ? (scene.speaker[step] ?? null) : scene.speaker;
}

export const stepCounts = slides.map((slide) => slide.beats.length);

/** The cover is on the screen before the talk, so it is slide 0 and the first slide of the talk stays slide 1. */
export const firstSlideNumber = slides[0].visual.kind === "cover" ? 0 : 1;

/** The slide where the talk starts: the first one after the cover. */
export const firstTalkSlide = 1 - firstSlideNumber;

const lastSlideNumber = slides.length - 1 + firstSlideNumber;

/** "Slide 3, beat 2". The cover is the "Title slide". */
export function positionLabel({ index, step }: BeatPosition) {
  const number = index + firstSlideNumber;
  return number === 0 ? "Title slide" : `Slide ${number}, beat ${step + 1}`;
}

/** "Slide 3 of 16, beat 2: Bottle", for the speaker view and for screen readers. */
export function slideHeading({ index, step, slide }: BeatEntry) {
  const number = index + firstSlideNumber;
  return number === 0 ? "Title slide" : `Slide ${number} of ${lastSlideNumber}, beat ${step + 1}: ${slide.name}`;
}

function timedEntries() {
  let time = 0;
  let number = 0;
  return slides.flatMap((slide, index) =>
    slide.beats.map((phrase, step): BeatEntry => {
      const id = `${slide.id}.${step + 1}`;
      const beat = { id, phrase, speaker: speakerOf(slide, step), seconds: plannedSeconds(slide, phrase, id), time };
      time += beat.seconds;
      number += 1;
      return { beat, slide, index, step, number: number - 1 };
    }),
  );
}

export const orderedBeats: BeatEntry[] = timedEntries();

export const plannedTalkSeconds = sum(orderedBeats.map(({ beat }) => beat.seconds));

export function entryAt({ index, step }: BeatPosition) {
  return orderedBeats.find((entry) => entry.index === index && entry.step === step) ?? orderedBeats[0];
}

export function entryAfter(entry: BeatEntry) {
  return orderedBeats[entry.number + 1];
}
