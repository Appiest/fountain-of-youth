const BODY_LINE_WIDTHS = ["w-full", "w-11/12", "w-full", "w-3/5"];

function Tape({ className }: { className: string }) {
  return <span aria-hidden className={`absolute h-[46px] w-[170px] bg-ochre/70 ${className}`} />;
}

/** A generic boil-water notice. It names no real agency. */
export function NoticeVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pb-band">
      <div role="img" aria-label="A faded public notice that says not to drink the tap water" className="enter-rise relative w-[820px] rotate-3 bg-paper-sunken text-earth shadow-float">
        <Tape className="-top-5 -left-12 -rotate-12" />
        <Tape className="-top-5 -right-12 rotate-12" />
        <div className="opacity-60">
          <p className="bg-earth px-14 py-6 font-display text-title font-extrabold text-paper-sunken">Public notice</p>
          <div className="px-14 pt-10 pb-12">
            <p className="font-display text-headline font-extrabold">Do not drink the tap water</p>
            <div className="mt-10 flex items-end gap-12">
              <div className="flex flex-1 flex-col gap-5">
                {BODY_LINE_WIDTHS.map((width, index) => (
                  <span key={index} className={`h-5 bg-earth/35 ${width}`} />
                ))}
              </div>
              <span className="size-[130px] shrink-0 rounded-full ring-8 ring-earth/40 ring-inset" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
