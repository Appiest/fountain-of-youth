import type { Reach, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { Medallion, MedallionArt } from "../parts/Medallion";
import { Reveal } from "../parts/Reveal";
import type { VisualProps } from "./visualProps";

/** A person in the label's oval, and below it the places where the campaign reaches that person. The print ad stands beside the oval when its file arrives. */
function ReachedPerson({ reach, showPlaces }: { reach: Reach; showPlaces: boolean }) {
  const { persona, places, ad } = reach;
  return (
    <div className="w-[800px]">
      <div className="flex items-end gap-10">
        <Medallion className="h-[430px] shrink-0">
          <MedallionArt art={persona.photo} />
        </Medallion>
        {ad.src && (
          <Reveal shown={showPlaces}>
            <img src={asset(ad.src)} alt={ad.alt} className="max-h-[430px] max-w-[420px] shadow-lift" />
          </Reveal>
        )}
      </div>
      <p className="mt-7 font-display text-headline font-extrabold">
        {persona.name}, {persona.age}
      </p>
      <p className="mt-1 text-title">{persona.home}</p>
      <Reveal shown={showPlaces} className="mt-8">
        <ul className="font-display text-title font-semibold">
          {places.map((place) => (
            <li key={place} className="flex items-center gap-6">
              <span aria-hidden className="size-5 shrink-0 rounded-full bg-gold-lit ring-4 ring-navy" />
              {place}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

/** One person comes in on each beat. The places of all of them come in on the beat after the last person. */
export function AudienceVisual({ visual, step }: VisualProps<VisualOf<"audience">>) {
  const placesStep = visual.reaches.length;
  return (
    <div className="absolute inset-x-words-x inset-y-0 flex items-center justify-between">
      {visual.reaches.map((reach, position) => (
        <Reveal key={reach.persona.name} shown={step >= position}>
          <ReachedPerson reach={reach} showPlaces={step >= placesStep} />
        </Reveal>
      ))}
    </div>
  );
}
