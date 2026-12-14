import { talk, team } from "@/content/beats";
import type { VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { PictureColumn } from "../parts/PictureColumn";
import { Reveal } from "../parts/Reveal";
import { StandingVessel } from "../parts/StandingVessel";
import { Wordmark } from "../parts/Wordmark";
import type { VisualProps } from "./visualProps";

const presenters = new Intl.ListFormat("en", { type: "conjunction" }).format(team);
const LAST_HALF = talk.taglineHalves.length - 1;

/** The step at which the first half of the tagline comes in. The thank-you slide shows the tagline from the start, and a scene with no tagline step never shows it. */
function firstTaglineStep({ taglineStep, thanks }: VisualOf<"title">) {
  if (thanks) return Number.NEGATIVE_INFINITY;
  return taglineStep ?? Number.POSITIVE_INFINITY;
}

function Thanks() {
  return (
    <div className="mt-12">
      <p className="font-display text-title font-bold">Thank you</p>
      <p className="mt-3 text-body">{presenters}</p>
      <p className="mt-2 text-caption">{talk.url}</p>
    </div>
  );
}

/** The name is always there. Each half of the tagline comes in on its own beat, and the launch line comes in with the last half. */
export function TitleVisual({ visual, step }: VisualProps<VisualOf<"title">>) {
  const { treatment, vessel, launchLine, thanks } = visual;
  const halvesShown = step - firstTaglineStep(visual);
  return (
    <>
      <div className="absolute inset-y-0 left-words-x flex w-[1120px] flex-col justify-center">
        <h1 className="enter-swap origin-left">
          {treatment.src ? <img src={asset(treatment.src)} alt={treatment.alt} className="max-h-[420px] w-auto" /> : <Wordmark className="text-poster" />}
        </h1>
        <div className="mt-8 font-display text-title font-medium">
          {talk.taglineHalves.map((half, position) => (
            <Reveal key={half} shown={halvesShown >= position}>
              <p>{half}</p>
            </Reveal>
          ))}
        </div>
        {launchLine && (
          <Reveal shown={halvesShown >= LAST_HALF} className="mt-10 text-body">
            <p>{launchLine}</p>
          </Reveal>
        )}
        {thanks && <Thanks />}
      </div>
      <PictureColumn>
        <StandingVessel art={vessel} className="h-[920px]" />
      </PictureColumn>
    </>
  );
}
