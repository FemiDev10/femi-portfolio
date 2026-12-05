/* Ọjà design tokens. Every colour, radius and font in the Ọjà screens comes from here. */

export const oja = {
  color: {
    surface: "#FBF6EE",   // cream page
    card: "#FFFFFF",
    ink: "#1E1611",       // near-black, warm
    muted: "#6E6056",     // secondary text (5.9:1 on surface)
    faint: "#A39486",     // tertiary text, placeholders, never for body copy
    line: "#E8DDCD",      // hairlines and unselected borders
    accent: "#C23F17",    // scotch-bonnet red: primary action + selected state only (5.4:1 with white)
    accentTint: "#FBE7DC",
    accentInk: "#FFFFFF",
    leaf: "#2F6A3E",      // secondary: veg / dietary tags only
    leafTint: "#E3EFE2",
    gold: "#E3A136",      // spice level pips only
    night: "#231A14",     // dark panels (box reveal, hero)
    kraft: "#C9A27A",     // delivery box card (illustration only)
    kraftShade: "#AE865F", // shaded box face (illustration only)
  },
  radius: { card: 16, button: 14, chip: 999, photo: 12, sheet: 24 },
  font: {
    display: "var(--font-oja-display), 'Bricolage Grotesque', sans-serif",
    text: "var(--font-oja-text), Figtree, sans-serif",
  },
  type: {
    // [size, lineHeight, weight, letterSpacing]
    hero: { fontSize: 40, lineHeight: "42px", fontWeight: 700, letterSpacing: "-0.03em" },
    title: { fontSize: 30, lineHeight: "33px", fontWeight: 700, letterSpacing: "-0.025em" },
    heading: { fontSize: 20, lineHeight: "24px", fontWeight: 650, letterSpacing: "-0.015em" },
    body: { fontSize: 16, lineHeight: "22px", fontWeight: 450, letterSpacing: "0" },
    small: { fontSize: 13, lineHeight: "18px", fontWeight: 500, letterSpacing: "0" },
    micro: { fontSize: 11, lineHeight: "14px", fontWeight: 600, letterSpacing: "0.06em" },
  },
  space: { gutter: 20 },
} as const;

export type OjaColor = keyof typeof oja.color;
