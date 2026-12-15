"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoAsset } from "@/content/types";
import { useDeckHold } from "../deckHold";
import { videoSource } from "../mediaCache";

const STILL_FRAME_SECONDS = 0.5;
const HOLD_GRACE_MS = 750;
/** The longest the deck waits for the first frame. After that a video that does not start no longer holds the deck. */
const START_WAIT_MS = 4000;

/**
 * feature: plays once from the start and holds the deck until the video ends.
 * loop: plays silently in a loop, for a mockup.
 * still: shows one frame, for the speaker view and the print view.
 */
type Playback = "feature" | "loop" | "still";

export function AdVideo({ video, playback, className }: { video: VideoAsset; playback: Playback; className?: string }) {
  const element = useRef<HTMLVideoElement>(null);
  const holdDeck = useDeckHold();
  const [source] = useState(() => videoSource(video.src));

  useEffect(() => {
    const player = element.current;
    if (!player || playback !== "feature") return;
    const release = holdDeck();
    let safety = window.setTimeout(release, START_WAIT_MS);
    const holdForItsLength = () => {
      window.clearTimeout(safety);
      safety = window.setTimeout(release, video.seconds * 1000 + HOLD_GRACE_MS);
    };
    player.addEventListener("playing", holdForItsLength, { once: true });
    player.addEventListener("ended", release, { once: true });
    player.addEventListener("error", release, { once: true });
    player.currentTime = 0;
    player.play().catch(() => {
      player.muted = true;
      player.play().catch(release);
    });
    return () => {
      window.clearTimeout(safety);
      player.removeEventListener("playing", holdForItsLength);
      player.removeEventListener("ended", release);
      player.removeEventListener("error", release);
      player.pause();
      release();
    };
  }, [holdDeck, playback, video.seconds]);

  return (
    <video
      ref={element}
      src={source}
      aria-label={video.alt}
      className={className}
      playsInline
      preload="auto"
      muted={playback !== "feature" || !video.hasSound}
      autoPlay={playback === "loop"}
      loop={playback === "loop"}
      onLoadedMetadata={(event) => {
        if (playback === "still") event.currentTarget.currentTime = STILL_FRAME_SECONDS;
      }}
    />
  );
}
