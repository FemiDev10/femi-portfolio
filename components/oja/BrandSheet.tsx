import type { CSSProperties, ReactNode } from "react";
import { Calendar, Map, Music2, StickyNote } from "lucide-react";
import { oja } from "./tokens";
import { AppIcon, Logo, Mark, Pattern, Wordmark } from "./Brand";

/* Ọjà brand board, 1200 × 720, 8 pt grid, 48 pt margins. For the case study. */

const C = oja.color;
const label: CSSProperties = { fontFamily: oja.font.text, fontSize: 11, lineHeight: "16px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" };
const ios = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, sans-serif";

function Panel({ children, bg = C.card, style }: { children: ReactNode; bg?: string; style?: CSSProperties }) {
  return <div style={{ position: "relative", background: bg, borderRadius: 16, overflow: "hidden", border: bg === C.card ? `1px solid ${C.line}` : "none", ...style }}>{children}</div>;
}

function Caption({ children, color = C.muted, style }: { children: ReactNode; color?: string; style?: CSSProperties }) {
  return <div style={{ ...label, color, ...style }}>{children}</div>;
}

const SWATCHES = [
  { name: "Scotch bonnet", hex: C.accent, role: "Action, selected", fg: "#fff" },
  { name: "Cream", hex: C.surface, role: "Surface", fg: C.ink, edge: true },
  { name: "Warm ink", hex: C.ink, role: "Text", fg: "#fff" },
  { name: "Night", hex: C.night, role: "Dark panels", fg: "#fff" },
  { name: "Leaf", hex: C.leaf, role: "Veg, dietary", fg: "#fff" },
  { name: "Gold", hex: C.gold, role: "Heat level", fg: C.ink },
];

function HomeIcon({ children, name, glyph }: { children?: ReactNode; name: string; glyph?: ReactNode }) {
  return (
    <div style={{ width: 64, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      {children ?? (
        <div style={{ width: 60, height: 60, borderRadius: 13.5, background: "rgba(255,255,255,0.10)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.72)" }}>
          {glyph}
        </div>
      )}
      <span style={{ fontFamily: ios, fontSize: 12, lineHeight: "14px", fontWeight: 500, color: "#fff", letterSpacing: "0.01em" }}>{name}</span>
    </div>
  );
}

export default function OjaBrandSheet() {
  return (
    <div style={{ width: 1200, height: 720, background: C.surface, padding: 48, boxSizing: "border-box", color: C.ink, fontFamily: oja.font.text, display: "flex", flexDirection: "column", gap: 24 }}>
      {/* header */}
      <div style={{ height: 32, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${C.line}`, paddingBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Mark size={24} color={C.accent} />
          <Caption color={C.ink}>Brand foundations</Caption>
        </div>
        <Caption>Concept · 2026</Caption>
      </div>

      <div style={{ flex: 1, display: "flex", gap: 24, minHeight: 0 }}>
        {/* left column: icon */}
        <div style={{ width: 504, display: "flex", flexDirection: "column", gap: 16 }}>
          <Panel style={{ height: 328, padding: 32, display: "flex", flexDirection: "column" }}>
            <Caption>App icon</Caption>
            <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 40 }}>
              {[180, 60, 29].map((s) => (
                <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
                  <div style={{ borderRadius: s * 0.225, boxShadow: s > 100 ? "0 24px 48px -16px rgba(122,40,12,0.35)" : "0 4px 8px -2px rgba(122,40,12,0.25)" }}>
                    <AppIcon size={s} />
                  </div>
                  <span style={{ fontFamily: oja.font.text, fontSize: 12, lineHeight: "16px", color: C.muted, fontVariantNumeric: "tabular-nums" }}>{s} pt</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel bg={C.night} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 48px" }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.07 }}>
              <Pattern width="100%" height="100%" color={C.gold} tile={40} />
            </div>
            <Caption color="rgba(255,255,255,0.5)" style={{ position: "absolute", top: 24, left: 32 }}>On the home screen</Caption>
            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", marginTop: 16 }}>
              <HomeIcon name="Calendar" glyph={<Calendar size={26} strokeWidth={1.75} />} />
              <HomeIcon name="Maps" glyph={<Map size={26} strokeWidth={1.75} />} />
              <HomeIcon name="Ọjà">
                <div style={{ borderRadius: 13.5, boxShadow: "0 0 0 1px rgba(255,255,255,0.06)" }}>
                  <AppIcon size={60} />
                </div>
              </HomeIcon>
              <HomeIcon name="Music" glyph={<Music2 size={26} strokeWidth={1.75} />} />
              <HomeIcon name="Notes" glyph={<StickyNote size={26} strokeWidth={1.75} />} />
            </div>
          </Panel>
        </div>

        {/* right column */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          {/* lockup */}
          <Panel bg={C.accent} style={{ height: 200, padding: 32, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 216, opacity: 0.14, maskImage: "linear-gradient(90deg, transparent, #000 60%)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 60%)" }}>
              <Pattern width="100%" height="100%" color={C.surface} />
            </div>
            <Caption color="rgba(255,255,255,0.7)" style={{ position: "relative" }}>Logo lockup</Caption>
            <div style={{ position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
              <Logo size={64} color={C.surface} />
              <div style={{ fontFamily: oja.font.text, fontSize: 15, lineHeight: "20px", fontWeight: 500, color: C.surface, opacity: 0.88, paddingBottom: 8, textAlign: "right" }}>
                Taste of home,<br />in a box.
              </div>
            </div>
          </Panel>

          {/* palette */}
          <div style={{ height: 144, display: "flex", gap: 8 }}>
            {SWATCHES.map((s) => (
              <div key={s.hex} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ height: 80, borderRadius: 12, background: s.hex, border: s.edge ? `1px solid ${C.line}` : "none", padding: 8, display: "flex", alignItems: "flex-end" }}>
                  <span style={{ fontFamily: oja.font.text, fontSize: 11, lineHeight: "14px", fontWeight: 600, color: s.fg, opacity: 0.9, fontVariantNumeric: "tabular-nums" }}>{s.hex}</span>
                </div>
                <div>
                  <div style={{ fontFamily: oja.font.text, fontSize: 13, lineHeight: "18px", fontWeight: 650 }}>{s.name}</div>
                  <div style={{ fontFamily: oja.font.text, fontSize: 12, lineHeight: "16px", color: C.muted }}>{s.role}</div>
                </div>
              </div>
            ))}
          </div>

          {/* type + pattern */}
          <div style={{ flex: 1, display: "flex", gap: 16 }}>
            <Panel style={{ flex: 1, padding: 24, display: "flex", gap: 24 }}>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <Caption>Display</Caption>
                <div style={{ fontFamily: oja.font.display, fontWeight: 800, fontSize: 96, lineHeight: "80px", letterSpacing: "-0.05em", color: C.ink }}>Aa</div>
                <div style={{ fontSize: 12, lineHeight: "16px", color: C.muted }}>Bricolage Grotesque<br />700 · 800</div>
              </div>
              <div style={{ width: 1, background: C.line }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <Caption>Text</Caption>
                <div>
                  <div style={{ fontFamily: oja.font.display, fontWeight: 700, fontSize: 22, lineHeight: "24px", letterSpacing: "-0.025em", marginBottom: 8 }}>Egusi soup</div>
                  <div style={{ fontSize: 14, lineHeight: "20px", color: C.ink }}>Spinach, crayfish and pounded yam. Pepper on the side.</div>
                </div>
                <div style={{ fontSize: 12, lineHeight: "16px", color: C.muted }}>Figtree<br />450 · 600</div>
              </div>
            </Panel>
            <Panel style={{ width: 168, display: "flex", flexDirection: "column" }}>
              <div style={{ flex: 1, background: C.accentTint }}>
                <Pattern width="100%" height="100%" color={C.accent} tile={44} />
              </div>
              <div style={{ padding: "12px 16px", borderTop: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Caption style={{ fontSize: 10 }}>Adire repeat</Caption>
                <Wordmark size={14} color={C.accent} />
              </div>
            </Panel>
          </div>
        </div>
      </div>
    </div>
  );
}
