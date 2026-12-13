import { talk } from "@/content/beats";

const [firstWord, ...rest] = talk.title.split(" ");

/** The product logotype. Marcellus SC is a small-caps face, so the text stays in natural case. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`block font-wordmark ${className}`}>
      <span className="block">{firstWord}</span>
      <span className="block">{rest.join(" ")}</span>
    </span>
  );
}
