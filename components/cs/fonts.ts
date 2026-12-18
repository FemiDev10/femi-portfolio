import { Bricolage_Grotesque, Figtree, Fraunces, Hanken_Grotesk, Inter, Newsreader } from "next/font/google";

/* Ọjà: a warm grotesque with personality for headlines, a friendly humanist sans for text. */
export const ojaDisplay = Bricolage_Grotesque({ subsets: ["latin", "latin-ext", "vietnamese"], display: "swap", variable: "--font-oja-display" });
export const ojaText = Figtree({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-oja-text" });

/* Sooner: a soft, humane serif for headlines and Inter for clear, accessible text. */
export const soonerDisplay = Fraunces({ subsets: ["latin", "latin-ext"], display: "swap", axes: ["SOFT", "opsz"], variable: "--font-sooner-display" });
export const soonerText = Inter({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-sooner-text" });

/* Last Things: a text serif with optical sizes, used for one sentence per screen; data stays in the iOS system sans. */
export const ltSerif = Newsreader({ subsets: ["latin", "latin-ext"], display: "swap", style: ["normal", "italic"], axes: ["opsz"], variable: "--font-lt-serif" });
/* Last Things app: a plain grotesque whose bold figures hold up at any size, because the figure is the hero of most screens. */
export const ltSans = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-lt-sans" });

export const caseStudyFonts = [ltSans, ltSerif, ojaDisplay, ojaText, soonerDisplay, soonerText].map((f) => f.variable).join(" ");
