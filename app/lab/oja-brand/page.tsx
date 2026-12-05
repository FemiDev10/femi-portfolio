import { caseStudyFonts } from "@/components/cs/fonts";
import OjaBrandSheet from "@/components/oja/BrandSheet";
import { BoxIllustration } from "@/components/oja/Brand";
import { oja } from "@/components/oja/tokens";

/* Internal preview of the Ọjà brand board. Not linked from the site. */
export const metadata = { robots: { index: false } };

export default function OjaBrandLab() {
  return (
    <div className={caseStudyFonts} style={{ background: "#e9e4dc", minHeight: "100vh", padding: 40, display: "flex", flexDirection: "column", gap: 40, alignItems: "flex-start" }}>
      <div style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.08), 0 24px 48px -24px rgba(0,0,0,0.25)" }}>
        <OjaBrandSheet />
      </div>
      <div style={{ background: oja.color.surface, padding: 40, borderRadius: 16 }}>
        <BoxIllustration width={480} />
      </div>
    </div>
  );
}
