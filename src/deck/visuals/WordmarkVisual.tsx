import { Wordmark } from "../parts/Wordmark";

export function WordmarkVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pb-band text-center">
      <h1 className="enter-punch">
        <Wordmark className="text-poster" />
      </h1>
    </div>
  );
}
