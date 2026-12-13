import { ChatCircle, Heart, InstagramLogo, PaperPlaneTilt, TiktokLogo } from "@phosphor-icons/react";
import { talk } from "@/content/beats";
import type { VisualOf } from "@/content/types";
import { AdVideo } from "../parts/AdVideo";
import type { VisualProps } from "./visualProps";

const feedActions = [Heart, ChatCircle, PaperPlaneTilt];

function FeedOverlay() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-end justify-between bg-linear-to-t from-night/70 to-transparent to-40% p-8 text-paper-raised">
      <p className="text-caption font-semibold">
        {talk.title}
        <span className="block text-fineprint font-normal">Sponsored</span>
      </p>
      <p className="flex flex-col gap-7">
        {feedActions.map((Icon) => (
          <Icon key={Icon.displayName} size={48} weight="fill" />
        ))}
      </p>
    </div>
  );
}

export function PhoneVisual({ visual, live }: VisualProps<VisualOf<"phone">>) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[130px] pb-band">
      <TiktokLogo size={230} weight="fill" aria-label="TikTok" className="enter-rise" />
      <div className="enter-punch h-[940px] w-[462px] shrink-0 rounded-[64px] bg-night p-[14px] shadow-float">
        <div className="relative h-full w-full overflow-hidden rounded-[50px] bg-night-raised">
          <AdVideo video={visual.video} playback={live ? "loop" : "still"} className="h-full w-full object-cover" />
          <FeedOverlay />
        </div>
      </div>
      <InstagramLogo size={230} weight="fill" aria-label="Instagram" className="enter-rise" />
    </div>
  );
}
