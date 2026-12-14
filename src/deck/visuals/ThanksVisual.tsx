import { talk, team } from "@/content/beats";
import type { VisualOf } from "@/content/types";
import { Logo } from "../parts/Logo";
import { Photo } from "../parts/Photo";
import type { VisualProps } from "./visualProps";

const presenters = new Intl.ListFormat("en", { type: "conjunction" }).format(team);

/**
 * The product shot fills the slide, with the logo small in the top left corner.
 * On the open left side the tagline shows first, and on the next click it changes to the thanks.
 */
export function ThanksVisual({ visual, step }: VisualProps<VisualOf<"thanks">>) {
  const saysThanks = step >= 1;
  return (
    <>
      <Photo frame={visual.backdrop} className="absolute inset-0" />
      <h1 className="absolute top-[126px] left-[88px]">
        <Logo art={visual.logo} className="w-[260px]" />
      </h1>
      <div key={saysThanks ? "thanks" : "tagline"} className="enter-swap absolute top-[434px] left-words-x w-[860px] text-navy">
        <p className="font-display text-title font-bold text-balance">{saysThanks ? "Thank you" : talk.tagline}</p>
        {saysThanks && <p className="mt-3 text-body">{presenters}</p>}
      </div>
    </>
  );
}
