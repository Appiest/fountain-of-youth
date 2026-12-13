import { talk, team } from "@/content/beats";
import type { VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { PictureColumn } from "../parts/PictureColumn";
import { Reveal } from "../parts/Reveal";
import { StandingVessel } from "../parts/StandingVessel";
import { Wordmark } from "../parts/Wordmark";
import type { VisualProps } from "./visualProps";

const presenters = new Intl.ListFormat("en", { type: "conjunction" }).format(team);
const LAUNCH_LINE_STEP = talk.taglineHalves.length;

function Thanks() {
  return (
    <div className="mt-12">
      <p className="font-display text-title font-bold">Thank you</p>
      <p className="mt-3 text-body">{presenters}</p>
      <p className="mt-2 text-caption">{talk.url}</p>
    </div>
  );
}

/** The name comes first. Each half of the tagline then comes in on its own beat. The thank-you slide shows all parts at once. */
export function TitleVisual({ visual, step }: VisualProps<VisualOf<"title">>) {
  const { treatment, vessel, launchLine, thanks } = visual;
  const shownThrough = thanks ? Number.POSITIVE_INFINITY : step;
  return (
    <>
      <div className="absolute inset-y-0 left-words-x flex w-[1120px] flex-col justify-center">
        <h1 className="enter-swap origin-left">
          {treatment.src ? <img src={asset(treatment.src)} alt={treatment.alt} className="max-h-[420px] w-auto" /> : <Wordmark className="text-poster" />}
        </h1>
        <div className="mt-8 font-display text-title font-medium">
          {talk.taglineHalves.map((half, position) => (
            <Reveal key={half} shown={shownThrough > position}>
              <p>{half}</p>
            </Reveal>
          ))}
        </div>
        {launchLine && (
          <Reveal shown={shownThrough >= LAUNCH_LINE_STEP} className="mt-10 text-body">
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
