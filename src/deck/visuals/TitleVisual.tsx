import { talk, team } from "@/content/beats";
import type { VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { Vessel } from "../parts/Vessel";
import { Wordmark } from "../parts/Wordmark";

const presenters = new Intl.ListFormat("en", { type: "conjunction" }).format(team);

function Thanks() {
  return (
    <div className="enter-rise mt-14">
      <p className="font-display text-title font-bold">Thank you</p>
      <p className="mt-3 text-body">{presenters}</p>
      <p className="mt-2 text-caption">{talk.url}</p>
    </div>
  );
}

export function TitleVisual({ visual }: { visual: VisualOf<"title"> }) {
  const { art, launchLine, thanks } = visual;
  return (
    <div className="absolute inset-0 flex items-center gap-[110px] pr-stage-x pb-band pl-[190px]">
      {art.src ? (
        <img src={asset(art.src)} alt={art.alt} className="enter-rise h-[900px] w-[640px] shrink-0 object-contain" />
      ) : (
        <Vessel label={{ ground: "paper" }} className="enter-rise h-[920px] shrink-0" />
      )}
      <div>
        <h1 className="enter-punch origin-left">
          <Wordmark className="text-display" />
        </h1>
        <p className="mt-6 font-display text-title font-medium">{talk.tagline}</p>
        {launchLine && <p className="mt-10 text-body">{launchLine}</p>}
        {thanks && <Thanks />}
      </div>
    </div>
  );
}
