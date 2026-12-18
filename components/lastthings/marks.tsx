"use client";

/* Colour comes from the things themselves: a company in its own colour, a relative's face.
   The person who died never has a photo (theme 2); these are the living people helping. */

import type { CSSProperties, ReactNode } from "react";

const CO: Record<string, { bg: string; fg?: string; t: string; s?: number }> = {
  Sky: { bg: "#0B3EA8", t: "sky", s: 0.36 },
  PureGym: { bg: "#00A99D", t: "PG" },
  Spotify: { bg: "#1ED760", fg: "#0B0B0B", t: "" },
  RNLI: { bg: "#E32219", t: "RNLI", s: 0.25 },
  "Aviva home insurance": { bg: "#FFD900", fg: "#004FB6", t: "AV" },
  EE: { bg: "#00797D", fg: "#FFE600", t: "EE" },
  "TV Licence": { bg: "#1D1D1B", t: "TV" },
  "Lewisham council tax": { bg: "#2C6E49", t: "L" },
  "State Pension": { bg: "#1D4F91", t: "SP" },
  "Hartley & Sons": { bg: "#3B2F2A", fg: "#EBD9C8", t: "H&S", s: 0.3 },
};

export const hasMark = (name: string) => name in CO;

export function Company({ name, size = 40, style }: { name: string; size?: number; style?: CSSProperties }) {
  const c = CO[name];
  return (
    <span aria-hidden className="flex shrink-0 items-center justify-center rounded-full" style={{ width: size, height: size, background: c.bg, color: c.fg ?? "#fff", fontSize: size * (c.s ?? 0.38), fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, ...style }}>
      {name === "Spotify"
        ? <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round"><path d="M4 8.6c5.4-1.6 11.2-1 16 1.7" strokeWidth="2.6" /><path d="M5 12.7c4.5-1.2 9.2-.7 13 1.5" strokeWidth="2.2" /><path d="M6 16.5c3.6-.9 7.3-.5 10.4 1.3" strokeWidth="1.8" /></svg>
        : c.t}
    </span>
  );
}

/* Stock portraits from Unsplash (free licence), kept in the repo. Photo ids:
   tolu 1590955256762-e60f6e08122a, kunle 1770452603217-89b4f03e8271, bisi 1723922967349-d54aabf4084d,
   ade 1605973149643-5d9e1cf4a139, bola 1668752515680-075bf648d8fa */
const pic = (who: string) => `/last-things/faces/${who}.jpg`;
export type Relative = { id: string; name: string; is: string; src: string; tone: string };
export const RELATIVES: Record<"tolu" | "kunle" | "bisi" | "ade" | "bola", Relative> = {
  tolu: { id: "tolu", name: "Tolu", is: "You", src: pic("tolu"), tone: "#7A5C46" },
  kunle: { id: "kunle", name: "Kunle", is: "Your brother", src: pic("kunle"), tone: "#3B3F4A" },
  bisi: { id: "bisi", name: "Bisi", is: "Your sister", src: pic("bisi"), tone: "#8C5A3C" },
  ade: { id: "ade", name: "Ade", is: "Your cousin", src: pic("ade"), tone: "#5E6B7A" },
  bola: { id: "bola", name: "Bola", is: "Your aunt", src: pic("bola"), tone: "#8A7B3C" },
};

/** A face. The initial sits underneath, so a slow or blocked image still reads. */
export function Face({ who, size = 40, ring, children }: { who: Relative; size?: number; ring?: string; children?: ReactNode }) {
  return (
    <span aria-hidden className="relative flex shrink-0 items-center justify-center rounded-full" style={{ width: size, height: size, background: who.tone, color: "#fff", fontSize: size * 0.4, fontWeight: 700, boxShadow: ring ? `0 0 0 2.5px ${ring}` : undefined }}>
      {who.name[0]}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={who.src} alt="" width={size} height={size} draggable={false} loading="lazy" className="absolute inset-0 h-full w-full rounded-full object-cover" />
      {children}
    </span>
  );
}
