export const NOTE_MAX_CHARACTERS = 2000;

export type PersonalDetail = "email" | "phone" | "name";

const EMAIL = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const PHONE = /\+?\d[\d\s().-]{6,}\d/;
const NAME = /\b(my name is|i am|i'm|this is|ask|contact|email|call)\s+[A-Z][a-z]+/i;

/**
 * What in the text looks like a personal detail, so the card can ask the writer to check before sending.
 * A hint, not a filter: the writer may send anyway.
 */
export function personalDetailsIn(text: string): PersonalDetail[] {
  const found: PersonalDetail[] = [];
  if (EMAIL.test(text)) found.push("email");
  if (PHONE.test(text.replace(EMAIL, ""))) found.push("phone");
  if (NAME.test(text) && /\s[A-Z][a-z]+/.test(text)) found.push("name");
  return found;
}

const detailWords: Record<PersonalDetail, string> = { email: "an email address", phone: "a phone number", name: "a name" };

export function listedDetails(details: PersonalDetail[]) {
  return new Intl.ListFormat("en", { type: "disjunction" }).format(details.map((detail) => detailWords[detail]));
}
