import { InstagramLogo, TiktokLogo } from "@phosphor-icons/react";
import type { VisualOf } from "@/content/types";
import { AdVideo } from "../parts/AdVideo";
import type { VisualProps } from "./visualProps";

export function VideoVisual({ visual, live }: VisualProps<VisualOf<"video">>) {
  return (
    <div className="absolute inset-0">
      <div className="absolute top-[26px] left-1/2 h-[960px] w-[540px] -translate-x-1/2 overflow-hidden rounded-[28px] bg-navy-deep shadow-float">
        <AdVideo video={visual.video} playback={live ? "feature" : "still"} className="h-full w-full object-cover" />
      </div>
      <p className="absolute bottom-[60px] left-[1270px] flex gap-6 opacity-60">
        <InstagramLogo size={64} aria-label="Instagram Reels" />
        <TiktokLogo size={64} aria-label="TikTok" />
      </p>
    </div>
  );
}
