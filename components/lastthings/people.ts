/* Who died, and what that changes. The service can't assume a parent: the relationship sets the words the app
   uses, the suggested names, and who may apply if there's no will. Sample people, nothing real.
   Order of who can apply without a will: Non-Contentious Probate Rules 1987, rule 22 (England and Wales). */

export type Rel = "mum" | "dad" | "husband" | "wife" | "partner" | "brother" | "sister" | "son" | "daughter" | "grandad" | "nan" | "friend" | "other";

export type Person = {
  rel: Rel;
  /** First name, used on screens unless the user picks another. */
  name: string;
  full: string;
  short: string;
  born: number;
  /** "dad", "nan": words people use as a name. Empty when nobody would ("my sister's accounts"). */
  callsign?: string;
  he: string; him: string; his: string; hes: string;
  /** Who helps Tolu. Never the person who died. */
  helper: string;
  helperIs: string;
  noWill: boolean;
  /** If there's no will, can you apply? Shown on the role screen. */
  order: string;
  /** The person's two colours, used only on their year mark. */
  tint: [string, string];
};

const HE = { he: "he", him: "him", his: "his", hes: "he's" };
const SHE = { he: "she", him: "her", his: "her", hes: "she's" };
const THEY = { he: "they", him: "them", his: "their", hes: "they've" };
const KUNLE = { helper: "Kunle", helperIs: "your brother" };

const CLAY: [string, string] = ["#A8452A", "#E5A06E"];
const PINE: [string, string] = ["#1E5B57", "#86B7A2"];
const ROSE: [string, string] = ["#9C3550", "#E7A3A0"];
const GOLD: [string, string] = ["#A96A12", "#EBC46D"];
const SLATE: [string, string] = ["#2F4B66", "#93B1C6"];

const CHILDREN = "Without a will, a husband, wife or civil partner applies first. If there isn't one, his children can.";
const SPOUSE = "Without a will, you're first in line to apply.";

export const PEOPLE: Record<Rel, Person> = {
  mum: { rel: "mum", name: "Folake", full: "Folake Ruth Adeyemi", short: "Folake Adeyemi", born: 1952, callsign: "Mum", ...SHE, ...KUNLE, noWill: false, order: CHILDREN.replace("his", "her"), tint: ROSE },
  dad: { rel: "dad", name: "Peter", full: "Peter Oluwole Adeyemi", short: "Peter Adeyemi", born: 1949, callsign: "Dad", ...HE, ...KUNLE, noWill: false, order: CHILDREN, tint: CLAY },
  husband: { rel: "husband", name: "Daniel", full: "Daniel James Adeyemi", short: "Daniel Adeyemi", born: 1979, ...HE, ...KUNLE, noWill: false, order: SPOUSE, tint: PINE },
  wife: { rel: "wife", name: "Hannah", full: "Hannah Mary Adeyemi", short: "Hannah Adeyemi", born: 1982, ...SHE, ...KUNLE, noWill: false, order: SPOUSE, tint: GOLD },
  partner: { rel: "partner", name: "Sam", full: "Sam Elliot Reid", short: "Sam Reid", born: 1984, ...THEY, ...KUNLE, noWill: false, order: "Without a will, an unmarried partner can't usually apply. We'll help you find out who can.", tint: SLATE },
  brother: { rel: "brother", name: "Dayo", full: "Dayo Samuel Adeyemi", short: "Dayo Adeyemi", born: 1988, ...HE, helper: "Bisi", helperIs: "your sister", noWill: true, order: "Without a will, you can apply if he had no husband, wife, civil partner, children or living parents.", tint: SLATE },
  sister: { rel: "sister", name: "Amara", full: "Amara Joy Adeyemi", short: "Amara Adeyemi", born: 1985, ...SHE, ...KUNLE, noWill: true, order: "Without a will, you can apply if she had no husband, wife, civil partner, children or living parents.", tint: PINE },
  son: { rel: "son", name: "Tobi", full: "Tobi Michael Adeyemi", short: "Tobi Adeyemi", born: 2002, ...HE, ...KUNLE, noWill: true, order: "Without a will, a parent can apply if he had no husband, wife, civil partner or children.", tint: GOLD },
  daughter: { rel: "daughter", name: "Zara", full: "Zara Grace Adeyemi", short: "Zara Adeyemi", born: 2000, ...SHE, ...KUNLE, noWill: true, order: "Without a will, a parent can apply if she had no husband, wife, civil partner or children.", tint: ROSE },
  grandad: { rel: "grandad", name: "Samuel", full: "Samuel Ade Adeyemi", short: "Samuel Adeyemi", born: 1938, callsign: "Grandad", ...HE, ...KUNLE, noWill: false, order: "Without a will, his husband, wife or civil partner applies first, then his children. You can if your own parent has died.", tint: SLATE },
  nan: { rel: "nan", name: "Esther", full: "Esther Abeni Adeyemi", short: "Esther Adeyemi", born: 1941, callsign: "Nan", ...SHE, ...KUNLE, noWill: false, order: "Without a will, her husband, wife or civil partner applies first, then her children. You can if your own parent has died.", tint: GOLD },
  friend: { rel: "friend", name: "Ruth", full: "Ruth Helen Bennett", short: "Ruth Bennett", born: 1957, ...SHE, ...KUNLE, noWill: false, order: "Without a will, a friend can't usually apply. We'll help you find out who can.", tint: PINE },
  other: { rel: "other", name: "Ruth", full: "Ruth Helen Bennett", short: "Ruth Bennett", born: 1957, ...SHE, ...KUNLE, noWill: false, order: "Without a will, the closest relative usually applies. We'll help you find out who can.", tint: PINE },
};

/** The wheel's order, roughly oldest first. */
export const WHEEL: Rel[] = ["grandad", "nan", "mum", "dad", "husband", "wife", "partner", "brother", "sister", "son", "daughter", "friend"];

export const ageOf = (p: Person) => 2026 - p.born;

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Copy is written once, with {tokens}; the person fills it in. `called` is the name the user chose. */
export function tell(p: Person, called: string, noWill: boolean) {
  const words: Record<string, string> = {
    name: called, first: p.name, he: p.he, him: p.him, his: p.his, hes: p.hes, He: cap(p.he), His: cap(p.his),
    sorry: p.rel === "other" ? "I'm sorry for your loss" : `I'm ${p.rel === "son" || p.rel === "daughter" ? "so " : ""}sorry about your ${p.rel}`,
    grant: noWill ? "letters of administration" : "the grant of probate",
    will: noWill ? "by the rules for when there's no will" : "as the will says",
    role: noWill ? "administrator" : "executor",
  };
  return (t: string) => t.replace(/\{(\w+)\}/g, (m, k) => words[k] ?? m);
}
