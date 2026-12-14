import { InstagramLogo, TiktokLogo } from "@phosphor-icons/react";
import type { VisualOf } from "@/content/types";
import { AdVideo } from "../parts/AdVideo";
import type { VisualProps } from "./visualProps";

/** The ad plays on a phone at a real phone's proportions (9 by 19.5), with the two apps it runs on in the top right corner. */
export function VideoVisual({ visual, live }: VisualProps<VisualOf<"video">>) {
  return (
    <div className="absolute inset-0">
      <div className="absolute top-1/2 left-1/2 h-[1000px] w-[462px] -translate-1/2 rounded-[64px] bg-ink p-3.5 shadow-float">
        <div className="relative h-full w-full overflow-hidden rounded-[52px] bg-navy-deep">
          <AdVideo video={visual.video} playback={live ? "feature" : "still"} className="h-full w-full object-cover" />
          <span className="absolute top-4 left-1/2 h-8 w-28 -translate-x-1/2 rounded-full bg-ink" />
        </div>
      </div>
      <p className="absolute top-14 right-16 flex gap-8 text-navy">
        <InstagramLogo size={84} aria-label="Instagram Reels" />
        <TiktokLogo size={84} aria-label="TikTok" />
      </p>
    </div>
  );
}
