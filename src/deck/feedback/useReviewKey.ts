"use client";

import { useSyncExternalStore } from "react";
import { feedback } from "@/content/feedback";

const REVIEW_PARAMETER = "review";

function subscribeToNothing() {
  return () => undefined;
}

function keyInAddress() {
  return new URLSearchParams(window.location.search).get(REVIEW_PARAMETER) ?? "";
}

/** The key of a review link (`?review=<key>`), or an empty string. The plain link has no key, so the audience sees no Feedback button. */
export function useReviewKey() {
  const reviewKey = useSyncExternalStore(subscribeToNothing, keyInAddress, () => "");
  return feedback.endpoint === "" ? "" : reviewKey;
}
