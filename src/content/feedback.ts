/**
 * Feedback on the deck. A teammate opens the deck with a review link (`?review=<key>`), writes a note on the slide in question,
 * and the relay Worker in feedback/worker gives the note to Claude Code, which changes the deck.
 * `endpoint` is the address of that Worker. NEXT_PUBLIC_FEEDBACK_ENDPOINT points a local build at a test Worker.
 */
export const feedback = {
  endpoint: process.env.NEXT_PUBLIC_FEEDBACK_ENDPOINT ?? "https://fountain-of-youth-deck-feedback.brendan-7a3.workers.dev/feedback",
  repository: "Appiest/fountain-of-youth",
};
