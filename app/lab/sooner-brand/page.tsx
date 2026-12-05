import { caseStudyFonts } from "@/components/cs/fonts";
import SoonerBrandSheet from "@/components/sooner/BrandSheet";
import { MapPreview, PathwayGlyph } from "@/components/sooner/Brand";
import { sooner } from "@/components/sooner/tokens";

/* Internal preview of the Sooner brand board. Not linked from the site. */
export const metadata = { robots: { index: false } };

export default function SoonerBrandLab() {
  return (
    <div className={caseStudyFonts} style={{ background: "#E4E4DD", minHeight: "100vh", padding: 40, display: "flex", flexDirection: "column", gap: 40, alignItems: "flex-start" }}>
      <div style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.08), 0 24px 48px -24px rgba(0,0,0,0.25)" }}>
        <SoonerBrandSheet />
      </div>
      <div style={{ background: sooner.color.surface, padding: 40, borderRadius: 16, display: "flex", gap: 40, alignItems: "center" }}>
        <MapPreview width={350} height={280} radiusMiles={15} style={{ borderRadius: 16 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <PathwayGlyph stage={1} total={7} width={300} />
          <PathwayGlyph stage={4} total={7} width={300} />
          <PathwayGlyph stage={7} total={7} width={300} />
        </div>
      </div>
    </div>
  );
}
