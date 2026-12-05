/* Sooner design tokens. Calm, legible, trustworthy. Not NHS blue: this is an independent concept. */

export const sooner = {
  color: {
    surface: "#F6F5F1",   // warm off-white page
    card: "#FFFFFF",
    ink: "#13201E",       // deep green-black
    muted: "#55615E",     // secondary text (6.3:1 on surface)
    faint: "#8A9390",     // placeholders, never body copy
    line: "#E1E1DA",
    accent: "#1E6B5B",    // deep teal-green: primary action + selected state + progress (6.3:1 with white)
    accentTint: "#E2EFEA",
    accentInk: "#FFFFFF",
    amber: "#A2520B",     // "needs attention" (5.6:1 on white)
    amberTint: "#FBEEDD",
    urgent: "#B42318",    // safety netting / emergency only
    urgentTint: "#FCE8E6",
    night: "#10201D",     // dark panels (splash, hero)
    dawn: "#F3D2A2",      // brand only: the dot in the mark (on accent / night). Never for text or state.
  },
  radius: { card: 18, button: 16, chip: 999, field: 14, sheet: 28 },
  font: {
    display: "var(--font-sooner-display), Fraunces, Georgia, serif",
    text: "var(--font-sooner-text), Inter, sans-serif",
  },
  type: {
    // Body is 17pt (iOS default Dynamic Type) because many users are older or unwell.
    hero: { fontSize: 38, lineHeight: "42px", fontWeight: 560, letterSpacing: "-0.02em" },
    title: { fontSize: 29, lineHeight: "34px", fontWeight: 560, letterSpacing: "-0.015em" },
    heading: { fontSize: 19, lineHeight: "24px", fontWeight: 600, letterSpacing: "-0.01em" },
    body: { fontSize: 17, lineHeight: "24px", fontWeight: 400, letterSpacing: "-0.01em" },
    small: { fontSize: 14, lineHeight: "20px", fontWeight: 500, letterSpacing: "-0.005em" },
    micro: { fontSize: 12, lineHeight: "16px", fontWeight: 600, letterSpacing: "0.04em" },
  },
  space: { gutter: 20 },
} as const;
