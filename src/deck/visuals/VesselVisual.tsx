import type { Asset, VisualOf } from "@/content/types";
import { asset } from "@/lib/asset";
import { PictureColumn } from "../parts/PictureColumn";
import { ContactShadow, StandingVessel } from "../parts/StandingVessel";
import { atStep } from "../parts/steps";
import type { VisualProps } from "./visualProps";

const besidePosition = ["right-full mr-[90px]", "left-full ml-[90px]"];

/** The new view comes in on top of the view before it. The outlines are the same, so only the surface seems to change. */
function MainVessel({ view, viewBefore }: { view: Asset; viewBefore?: Asset }) {
  const views = viewBefore && viewBefore.src !== view.src ? [viewBefore, view] : [view];
  return (
    <>
      <ContactShadow />
      {views.map(({ src, alt }) => src && <img key={src} src={asset(src)} alt={src === view.src ? alt : ""} className="enter-fade absolute inset-0 h-full w-full" />)}
    </>
  );
}

/** The bottles stand in a row. On a close shot the camera moves in from the ground up, so the labels fill the slide and the necks leave it. */
export function VesselVisual({ visual, step }: VisualProps<VisualOf<"vessel">>) {
  const shot = atStep(visual.shots, step);
  const [main, ...beside] = shot.vessels;
  const viewBefore = step > 0 ? atStep(visual.shots, step - 1).vessels[0] : undefined;
  return (
    <>
      <PictureColumn centered>
        <div className={`camera relative aspect-[312/1048] h-[880px] origin-bottom ${shot.closeOnLabels ? "scale-[1.65]" : ""}`}>
          <MainVessel view={main} viewBefore={viewBefore} />
          {beside.map((vessel, position) => (
            <div key={vessel.needs} className={`enter-part absolute inset-y-0 ${besidePosition[position]}`}>
              <StandingVessel art={vessel} className="h-full" />
            </div>
          ))}
        </div>
      </PictureColumn>
    </>
  );
}
