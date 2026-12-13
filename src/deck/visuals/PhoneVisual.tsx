import { ChatCircle, Heart, InstagramLogo, PaperPlaneTilt, TiktokLogo } from "@phosphor-icons/react";
import { talk } from "@/content/beats";
import type { VisualOf } from "@/content/types";
import { AdVideo } from "../parts/AdVideo";
import { PictureColumn } from "../parts/PictureColumn";
import { Reveal } from "../parts/Reveal";
import type { VisualProps } from "./visualProps";

const feedActions = [Heart, ChatCircle, PaperPlaneTilt];
const platforms = [
  { name: "TikTok", Logo: TiktokLogo },
  { name: "Instagram", Logo: InstagramLogo },
];

function FeedOverlay() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-end justify-between bg-linear-to-t from-navy-deep/70 to-transparent to-40% p-8 text-cream-raised">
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

/** The ad plays in a phone. Each beat adds the logo of the platform that the speaker names. */
export function PhoneVisual({ visual, step, live }: VisualProps<VisualOf<"phone">>) {
  return (
    <>
      <div className="absolute inset-y-0 left-words-x flex items-center gap-[110px]">
        {platforms.map(({ name, Logo }, position) => (
          <Reveal key={name} shown={step >= position}>
            <Logo size={340} weight="fill" aria-label={name} />
          </Reveal>
        ))}
      </div>
      <PictureColumn>
        <div className="h-[940px] w-[462px] shrink-0 rounded-[64px] bg-ink p-[14px] shadow-float">
          <div className="relative h-full w-full overflow-hidden rounded-[50px] bg-navy-deep">
            <AdVideo video={visual.video} playback={live ? "loop" : "still"} className="h-full w-full object-cover" />
            <FeedOverlay />
          </div>
        </div>
      </PictureColumn>
    </>
  );
}
