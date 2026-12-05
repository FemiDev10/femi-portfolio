import { Bricolage_Grotesque, Figtree, Fraunces, Inter } from "next/font/google";

/* Ọjà: a warm grotesque with personality for headlines, a friendly humanist sans for text. */
export const ojaDisplay = Bricolage_Grotesque({ subsets: ["latin", "latin-ext", "vietnamese"], display: "swap", variable: "--font-oja-display" });
export const ojaText = Figtree({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-oja-text" });

/* Sooner: a soft, humane serif for headlines and Inter for clear, accessible text. */
export const soonerDisplay = Fraunces({ subsets: ["latin", "latin-ext"], display: "swap", axes: ["SOFT", "opsz"], variable: "--font-sooner-display" });
export const soonerText = Inter({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-sooner-text" });

export const caseStudyFonts = [ojaDisplay, ojaText, soonerDisplay, soonerText].map((f) => f.variable).join(" ");
