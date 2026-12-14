"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { dictationProblem, recognitionConstructor, transcriptOf, type Recognition } from "./dictation";

/** Speech to text for the note. The card mounts only in the browser, so the browser can be asked at once whether it has speech recognition. */
export function useDictation(onWords: (words: string) => void) {
  const [supported] = useState(() => typeof window !== "undefined" && recognitionConstructor(window) !== null);
  const [listening, setListening] = useState(false);
  const [guess, setGuess] = useState("");
  const [problem, setProblem] = useState<string | null>(null);
  const recognition = useRef<Recognition | null>(null);
  const pending = useRef("");

  const stop = useCallback(() => recognition.current?.stop(), []);

  const start = useCallback(() => {
    const Constructor = recognitionConstructor(window);
    if (!Constructor) return;
    const next = new Constructor();
    next.lang = document.documentElement.lang || navigator.language || "en-US";
    next.continuous = true;
    next.interimResults = true;
    next.onresult = (event) => {
      const { settled, guess: words } = transcriptOf(event);
      if (settled) onWords(settled);
      pending.current = words;
      setGuess(words);
    };
    next.onerror = (event) => setProblem(dictationProblem(event.error));
    next.onend = () => {
      if (pending.current) onWords(pending.current);
      pending.current = "";
      setGuess("");
      setListening(false);
      recognition.current = null;
    };
    setProblem(null);
    recognition.current = next;
    next.start();
    setListening(true);
  }, [onWords]);

  useEffect(() => () => recognition.current?.stop(), []);

  return { supported, listening, guess, problem, start, stop };
}
