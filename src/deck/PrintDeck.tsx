import { BeatFrame } from "./BeatFrame";
import { orderedBeats, positionLabel } from "./deckOrder";

export function PrintDeck() {
  return (
    <main className="print-deck">
      {orderedBeats.map((entry) => (
        <section key={entry.beat.id} aria-label={positionLabel(entry)} className="not-last:break-after-page">
          <BeatFrame entry={entry} live={false} showBeatLabel={false} showAssetTags={false} />
        </section>
      ))}
    </main>
  );
}
