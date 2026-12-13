import { BeatFrame } from "./BeatFrame";
import { orderedBeats } from "./deckOrder";

export function PrintDeck() {
  return (
    <main className="print-deck">
      {orderedBeats.map((entry) => (
        <section key={entry.beat.id} aria-label={`Slide ${entry.index + 1}, beat ${entry.step + 1}`} className="not-last:break-after-page">
          <BeatFrame entry={entry} live={false} showBeatLabel={false} showAssetTags={false} />
        </section>
      ))}
    </main>
  );
}
