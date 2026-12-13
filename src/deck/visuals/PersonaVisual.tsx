import type { VisualOf } from "@/content/types";
import { Medallion, MedallionArt } from "../parts/Medallion";
import { PictureColumn } from "../parts/PictureColumn";
import { Reveal } from "../parts/Reveal";
import type { VisualProps } from "./visualProps";

const HOME_STEP = 1;

/** A portrait in the label's oval. The name and the age come first, and the home comes on the next beat. */
export function PersonaVisual({ visual, step }: VisualProps<VisualOf<"persona">>) {
  const { name, age, home, photo } = visual.persona;
  return (
    <>
      <div className="absolute inset-y-0 left-words-x flex w-[940px] flex-col justify-center">
        <h2 className="enter-swap origin-left font-display text-display font-extrabold figures-tabular">
          {name}, {age}
        </h2>
        <Reveal shown={step >= HOME_STEP} className="mt-8">
          <p className="font-display text-headline font-semibold">{home}</p>
        </Reveal>
      </div>
      <PictureColumn>
        <Medallion className="h-[900px]">
          <MedallionArt art={photo} />
        </Medallion>
      </PictureColumn>
    </>
  );
}
