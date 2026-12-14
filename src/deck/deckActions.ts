import { feedback } from "@/content/feedback";
import { asset } from "@/lib/asset";

export type DeckActionId =
  | "next"
  | "back"
  | "skipVideo"
  | "timedBeats"
  | "rehearse"
  | "copyTimes"
  | "forgetTimes"
  | "fullScreen"
  | "speakerView"
  | "facts"
  | "beatLabel"
  | "assetTags"
  | "print"
  | "feedback"
  | "recentChanges"
  | "notes";

export type DeckActions = Record<DeckActionId, () => void>;

export type MenuItem = { id: DeckActionId; label: string; keyName?: string; staysOpen?: boolean };

const moveGroup: MenuItem[] = [
  { id: "next", label: "Next", keyName: "→", staysOpen: true },
  { id: "back", label: "Back", keyName: "←", staysOpen: true },
  { id: "skipVideo", label: "Skip the video", keyName: "Shift →" },
];

const presenterGroups: MenuItem[][] = [
  [
    { id: "timedBeats", label: "Play the beats of a scene by timer", keyName: "T" },
    { id: "rehearse", label: "Record beat times", keyName: "R" },
    { id: "copyTimes", label: "Copy recorded times" },
    { id: "forgetTimes", label: "Forget recorded times" },
  ],
  [
    { id: "fullScreen", label: "Full screen", keyName: "F" },
    { id: "speakerView", label: "Speaker view", keyName: "S" },
    { id: "facts", label: "Facts behind this slide", keyName: "D" },
    { id: "beatLabel", label: "Slide and beat label", keyName: "B" },
    { id: "assetTags", label: "Missing-file tags", keyName: "A" },
    { id: "print", label: "Print all slides", keyName: "P" },
  ],
];

const reviewGroup: MenuItem[] = [
  { id: "feedback", label: "Feedback on this slide", keyName: "C" },
  { id: "recentChanges", label: "Recent changes" },
];

const closeGroup: MenuItem[] = [{ id: "notes", label: "Hide notes", keyName: "N" }];

/** The feedback rows show only on a review link. */
export function menuGroupsFor(reviewing: boolean): MenuItem[][] {
  return [moveGroup, ...presenterGroups, ...(reviewing ? [reviewGroup] : []), closeGroup];
}

export function openSpeakerView() {
  window.open(asset("/speaker/"), "fountain-of-youth-speaker", "width=1280,height=820");
}

export function openPrintView() {
  window.open(asset("/print/"), "_blank");
}

export function openRecentChanges() {
  window.open(`https://github.com/${feedback.repository}/commits/main`, "_blank", "noopener");
}
