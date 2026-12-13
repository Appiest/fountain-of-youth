"use client";

import { useCallback, useEffect, useRef } from "react";

const CHANNEL_NAME = "fountain-of-youth-deck";

export type DeckMessage = { type: "position"; index: number; step: number } | { type: "command"; action: "next" | "back" } | { type: "hello" };

type Post = (message: DeckMessage) => void;

/** Links the audience window and the speaker view, which are two windows of the same browser. */
export function useDeckChannel(onMessage: (message: DeckMessage, reply: Post) => void) {
  const handler = useRef(onMessage);
  const channel = useRef<BroadcastChannel | null>(null);
  const post = useCallback<Post>((message) => channel.current?.postMessage(message), []);

  useEffect(() => {
    handler.current = onMessage;
  });

  useEffect(() => {
    if (!("BroadcastChannel" in window)) return;
    const opened = new BroadcastChannel(CHANNEL_NAME);
    channel.current = opened;
    opened.onmessage = (event: MessageEvent<DeckMessage>) => handler.current(event.data, post);
    return () => {
      opened.close();
      channel.current = null;
    };
  }, [post]);

  return post;
}
