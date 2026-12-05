import type { CSSProperties, ReactNode } from "react";
import { Calendar, MessageCircle, Map as MapIcon } from "lucide-react";
import { sooner } from "./tokens";
import { AppIcon, Logo, MapPreview, Pattern, PathwayGlyph } from "./Brand";

/* Sooner brand board, 1200 × 720, 8 pt grid, 40 pt margins. For the case study. */

const C = sooner.color;
const label: CSSProperties = { fontFamily: sooner.font.text, fontSize: 11, lineHeight: "16px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" };
const ios = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif";

function Panel({ children, bg = C.card, style }: { children: ReactNode; bg?: string; style?: CSSProperties }) {
  return <div style={{ position: "relative", background: bg, borderRadius: 16, overflow: "hidden", border: bg === C.card ? `1px solid ${C.line}` : "none", ...style }}>{children}</div>;
}

function Caption({ children, color = C.muted, style }: { children: ReactNode; color?: string; style?: CSSProperties }) {
  return <div style={{ ...label, color, ...style }}>{children}</div>;
}

/* Contrast ratios are WCAG 2.x, computed from the hex values. */
const SWATCHES: { name: string; hex: string; role: string; fg: string; ratio: string; edge?: boolean }[] = [
  { name: "Evergreen", hex: C.accent, role: "Action, progress", fg: "#fff", ratio: "6.3:1 with white" },
  { name: "Ink", hex: C.ink, role: "Text", fg: "#fff", ratio: "15.4:1 on paper" },
  { name: "Paper", hex: C.surface, role: "Surface", fg: C.ink, ratio: "Page background", edge: true },
  { name: "Night", hex: C.night, role: "Splash, hero", fg: "#fff", ratio: "16.8:1 with white" },
  { name: "Mist", hex: C.accentTint, role: "Selected fill", fg: C.ink, ratio: "5.4:1 evergreen" },
  { name: "Amber", hex: C.amber, role: "Needs attention", fg: "#fff", ratio: "5.6:1 with white" },
  { name: "Signal", hex: C.urgent, role: "Urgent only", fg: "#fff", ratio: "6.6:1 with white" },
  { name: "Slate", hex: C.muted, role: "Secondary text", fg: "#fff", ratio: "5.9:1 on paper" },
];

function HomeIcon({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div style={{ width: 64, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      {children}
      <span style={{ fontFamily: ios, fontSize: 11, lineHeight: "13px", color: "#fff", fontWeight: 500, textShadow: "0 1px 2px rgba(0,0,0,0.35)" }}>{name}</span>
    </div>
  );
}

function SystemIcon({ bg, children }: { bg: string; children: ReactNode }) {
  return <div style={{ width: 60, height: 60, borderRadius: 13.5, background: bg, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>;
}

export default function SoonerBrandSheet() {
  return (
    <div style={{ width: 1200, height: 720, background: C.surface, color: C.ink, fontFamily: sooner.font.text, padding: 40, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 24 }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", height: 24 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <Caption color={C.ink}>Sooner</Caption>
          <Caption>Brand foundations</Caption>
        </div>
        <Caption>Wait well. Get seen sooner. · Concept, 2026</Caption>
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "320px 400px 1fr", gap: 24, minHeight: 0 }}>
        {/* ── Column 1: icon ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Panel bg={C.night} style={{ height: 344, padding: 24 }}>
            <Pattern width={320} height={344} color="#FFFFFF" opacity={0.07} style={{ position: "absolute", inset: 0 }} />
            <div style={{ position: "relative", display: "flex", flexDirection: "column", height: "100%" }}>
              <Caption color="rgba(255,255,255,0.6)">App icon</Caption>
              <div style={{ marginTop: 24, display: "flex", alignItems: "flex-end", gap: 24 }}>
                <div style={{ borderRadius: 27, boxShadow: "0 16px 32px -12px rgba(0,0,0,0.5)" }}>
                  <AppIcon size={120} />
                </div>
                {[40, 29].map((s) => (
                  <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <AppIcon size={s} />
                    <span style={{ fontSize: 11, lineHeight: "16px", color: "rgba(255,255,255,0.55)", fontVariantNumeric: "tabular-nums" }}>{s} pt</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
                <p style={{ fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 100, "opsz" 36', fontWeight: 500, fontSize: 19, lineHeight: "24px", color: "#fff", margin: 0, letterSpacing: "-0.01em" }}>
                  A clock sweep that grows as time moves, stopping just short of the dot: your appointment.
                </p>
                <span style={{ fontSize: 13, lineHeight: "18px", color: "rgba(255,255,255,0.62)" }}>No crosses, no hearts. Still reads at 29 pt.</span>
              </div>
            </div>
          </Panel>

          <Panel bg="#2E4D45" style={{ flex: 1, padding: 24, background: "linear-gradient(160deg, #557A6C 0%, #2E4D45 55%, #1C302B 100%)" }}>
            <Caption color="rgba(255,255,255,0.7)">On the home screen</Caption>
            <div style={{ position: "absolute", left: 24, right: 24, bottom: 32, display: "flex", justifyContent: "space-between" }}>
              <HomeIcon name="Calendar">
                <SystemIcon bg="#fff"><Calendar size={30} strokeWidth={1.75} color="#E5484D" /></SystemIcon>
              </HomeIcon>
              <HomeIcon name="Sooner">
                <AppIcon size={60} />
              </HomeIcon>
              <HomeIcon name="Messages">
                <SystemIcon bg="#3DC45A"><MessageCircle size={30} strokeWidth={1.75} color="#fff" fill="#fff" /></SystemIcon>
              </HomeIcon>
              <HomeIcon name="Maps">
                <SystemIcon bg="#F1EEE6"><MapIcon size={30} strokeWidth={1.75} color="#3A7D5C" /></SystemIcon>
              </HomeIcon>
            </div>
          </Panel>
        </div>

        {/* ── Column 2: logo + palette ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
          <Panel style={{ height: 128, padding: "20px 24px", display: "flex", flexDirection: "column" }}>
            <Caption>Logo · on paper</Caption>
            <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
              <Logo size={44} color={C.ink} markColor={C.accent} />
            </div>
          </Panel>
          <Panel bg={C.night} style={{ height: 128, padding: "20px 24px", display: "flex", flexDirection: "column" }}>
            <Caption color="rgba(255,255,255,0.6)">Logo · on night</Caption>
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Logo size={44} color="#fff" dotColor={C.dawn} />
              <Logo size={24} color="#fff" dotColor={C.dawn} />
            </div>
          </Panel>
          <Panel style={{ flex: 1, padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Caption>Colour · role · contrast</Caption>
              <Caption color={C.accent}>All text ≥ 4.5:1</Caption>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 16px", marginTop: 4 }}>
              {SWATCHES.map((s) => (
                <div key={s.hex} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: s.hex, boxShadow: s.edge || s.hex === C.accentTint ? `inset 0 0 0 1px ${C.line}` : undefined, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: s.fg, fontSize: 13, fontWeight: 600 }}>
                    Aa
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, lineHeight: "16px", fontWeight: 600, whiteSpace: "nowrap" }}>
                      {s.name} <span style={{ fontWeight: 500, color: C.muted, fontVariantNumeric: "tabular-nums" }}>{s.hex.toUpperCase()}</span>
                    </div>
                    <div style={{ fontSize: 12, lineHeight: "16px", color: C.muted, whiteSpace: "nowrap" }}>{s.role}</div>
                    <div style={{ fontSize: 12, lineHeight: "16px", color: C.ink, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{s.ratio}</div>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        {/* ── Column 3: type, pathway, map ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
          <Panel style={{ height: 280, padding: 24, display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Caption>Type</Caption>
              <Caption>Fraunces · Inter</Caption>
            </div>
            <p style={{ fontFamily: sooner.font.display, fontVariationSettings: '"SOFT" 50, "opsz" 72', ...sooner.type.hero, margin: "16px 0 0" }}>
              Wait well.<br />Get seen sooner.
            </p>
            <p style={{ ...sooner.type.body, color: C.ink, margin: "12px 0 0" }}>
              Most people here wait 18 to 30 weeks from this point.
            </p>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", fontSize: 12, lineHeight: "16px", color: C.muted }}>
              <span><b style={{ color: C.ink, fontWeight: 600 }}>Fraunces</b> 38/42 · 560 · soft 50 · headlines only</span>
              <span><b style={{ color: C.ink, fontWeight: 600 }}>Inter</b> 17/24 body, never below 14 · scales to AX5</span>
            </div>
          </Panel>

          <Panel style={{ height: 96, padding: "20px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Caption>Pathway glyph</Caption>
              <Caption color={C.accent}>Stage 5 of 7 · Pre-op</Caption>
            </div>
            <PathwayGlyph stage={5} total={7} width={304} style={{ marginTop: 12 }} />
          </Panel>

          <Panel style={{ flex: 1, padding: 0 }}>
            <MapPreview width={352} height={184} radiusMiles={25} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
            <Caption color={C.ink} style={{ position: "absolute", left: 16, top: 12, background: "rgba(255,255,255,0.85)", padding: "2px 8px", borderRadius: 6 }}>Map · travel radius</Caption>
          </Panel>
        </div>
      </div>
    </div>
  );
}
