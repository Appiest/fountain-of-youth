/**
 * The real length of each beat in seconds, from a rehearsal.
 * To record: open the deck, press R, press → on the first word, then press → on the first word of each beat.
 * The deck uses the recorded times at once on that computer. To give them to all computers,
 * open the menu in the notes box (N), select "Copy recorded times" and paste the result here.
 * A beat that is not in this list gets a share of the spoken seconds in proportion to its words.
 */
export const rehearsedSeconds: Record<string, number> = {};
