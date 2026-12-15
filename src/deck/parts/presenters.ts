import { team } from "@/content/beats";

/** The names of the team as one phrase: "Alene, Christine, Sara, Sam, and Brendan". */
export const presenterNames = new Intl.ListFormat("en", { type: "conjunction" }).format(team);
