/**
 * Speaking a note instead of typing it, with the browser's own speech recognition (the Web Speech API).
 * Chrome and Edge send the audio to their speech service. Safari can do it on the device. Firefox has none, so the microphone is not shown there.
 */

/** The few parts of a SpeechRecognition that the card uses. The DOM library ships no types for it. */
export type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export type RecognitionEvent = {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
};

type RecognitionConstructor = new () => Recognition;

/** The browser's speech recognition, or null when it has none. */
export function recognitionConstructor(scope: unknown): RecognitionConstructor | null {
  const holder = scope as { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor };
  return holder?.SpeechRecognition ?? holder?.webkitSpeechRecognition ?? null;
}

/** Splits one recognition event into the words it settled on and the words it is still guessing. */
export function transcriptOf(event: RecognitionEvent): { settled: string; guess: string } {
  let settled = "";
  let guess = "";
  for (let index = event.resultIndex; index < event.results.length; index += 1) {
    const result = event.results[index];
    if (result.isFinal) settled += result[0].transcript;
    else guess += result[0].transcript;
  }
  return { settled: settled.trim(), guess: guess.trim() };
}

/** Adds spoken words to what is already typed, with one space between, and capitalizes the start of a sentence. */
export function appendSpoken(typed: string, spoken: string): string {
  const words = spoken.trim();
  if (!words) return typed;
  const before = typed.replace(/\s+$/, "");
  const startsSentence = before === "" || /[.!?]$/.test(before);
  const next = startsSentence ? words.charAt(0).toUpperCase() + words.slice(1) : words;
  return before === "" ? next : `${before} ${next}`;
}

const dictationProblems: Record<string, string | null> = {
  "not-allowed": "The browser didn’t allow the microphone. Allow it in the address bar, or type instead.",
  "service-not-allowed": "The browser didn’t allow the microphone. Allow it in the address bar, or type instead.",
  "audio-capture": "No microphone was found. Type instead.",
  network: "Speech needs an internet connection. Type instead.",
  "no-speech": null,
  aborted: null,
};

/** What to tell the person when recognition stops with an error, or null when it simply ended. */
export function dictationProblem(error: string): string | null {
  return error in dictationProblems ? dictationProblems[error] : "Speech stopped. Try again, or type instead.";
}
