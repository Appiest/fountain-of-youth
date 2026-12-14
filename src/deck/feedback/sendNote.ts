import { feedback } from "@/content/feedback";
import { stepCounts, type BeatEntry } from "../deckOrder";

function scriptOf({ beat, slide }: BeatEntry) {
  if (beat.phrase === null) return "Nobody speaks on this beat.";
  return `${slide.speaker ?? "No speaker yet"}: ${beat.phrase}`;
}

/** The note with the slide, the beat and the script line it is about, as the relay Worker reads it. */
function noteAbout(entry: BeatEntry, reviewKey: string, text: string) {
  return {
    key: reviewKey,
    slide: entry.index + 1,
    beat: entry.step + 1,
    beats: stepCounts[entry.index],
    slideTitle: `${entry.slide.name}, scene “${entry.slide.id}”`,
    script: scriptOf(entry),
    text,
  };
}

/** Sends the note to the relay Worker. Throws an Error with words for the writer when the note did not arrive. */
export async function sendNote(entry: BeatEntry, reviewKey: string, text: string) {
  let response: Response;
  try {
    response = await fetch(feedback.endpoint, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(noteAbout(entry, reviewKey, text)) });
  } catch {
    throw new Error("Couldn’t reach Claude Code. Check the connection and try again.");
  }
  if (response.ok) return;
  const body = (await response.json().catch(() => ({}))) as { error?: string };
  throw new Error(body.error ?? "Something went wrong. Try again.");
}
