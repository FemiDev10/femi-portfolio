"use client";

import Image from "next/image";
import CheckoutThumbnailAnim from "@/components/CheckoutThumbnailAnim";
import CaseThumb from "@/components/cs/CaseThumb";
import { byId as ltScreen } from "@/components/lastthings/screens";
import { byId as soonerScreen } from "@/components/sooner/screens";

function LockBadge({ light = false }: { light?: boolean }) {
  return (
    <div style={{
      position: "absolute", top: 10, left: 10,
      display: "inline-flex", alignItems: "center", gap: 5,
      background: light ? "rgba(255,255,255,0.88)" : "rgba(17,17,17,0.72)",
      backdropFilter: "blur(8px)",
      border: light ? "1px solid rgba(17,17,17,0.1)" : "1px solid rgba(255,255,255,0.14)",
      borderRadius: 20, padding: "4px 10px 4px 7px",
      pointerEvents: "none",
    }}>
      <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
        <rect x="2" y="5.5" width="8" height="5.5" rx="1.5"
          stroke={light ? "rgba(17,17,17,0.7)" : "rgba(255,255,255,0.8)"} strokeWidth="1.3"/>
        <path d="M4 5.5V3.5a2 2 0 0 1 4 0V5.5"
          stroke={light ? "rgba(17,17,17,0.7)" : "rgba(255,255,255,0.8)"} strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
      <span style={{
        fontSize: 9, letterSpacing: "0.07em", fontWeight: 600,
        color: light ? "rgba(17,17,17,0.65)" : "rgba(255,255,255,0.8)",
      }}>PROTECTED</span>
    </div>
  );
}

export type Project = {
  title: string;
  year: number;
  description: string;
  links: { label: string; href: string; locked?: boolean }[];
  href?: string;
  thumbnail: React.ReactNode;
  category: string;
};


export const projects: Project[] = [
  {
    title: "Sooner",
    year: 2026,
    description:
      "Healthcare concept for people on NHS hospital waiting lists: a clear view of where you are, short-notice slots that fill cancellations, and check-ins that reach a nurse when things get worse.",
    href: "/projects/sooner",
    links: [{ label: "Case Study →", href: "/projects/sooner" }],
    category: "Mobile Apps",
    thumbnail: <CaseThumb bg="radial-gradient(120% 95% at 50% 0%, #2F8A76 0%, #1E6B5B 45%, #10201D 100%)" screens={[soonerScreen("plan-pathway"), soonerScreen("home-offer")]} />,
  },
  {
    title: "Last Things",
    year: 2026,
    description:
      "Banking concept for the person sorting out someone's money after they die. Built on a review of 60 published sources and an audit of six UK banks, then evaluated and fixed: the bank writes the list of payments to stop, the death certificate is sent once, and every wait has a number.",
    href: "/projects/last-things",
    links: [{ label: "Case Study →", href: "/projects/last-things" }],
    category: "Mobile Apps",
    thumbnail: <CaseThumb bg="#ECE9E2" screens={[ltScreen("lt-home"), ltScreen("lt-payments-after")]} />,
  },
  {
    title: "F1 Money Race",
    year: 2025,
    description:
      "Flutter app where your bank accounts race like F1 cars. Finance as pit stops, lap times, positions.",
    href: "/projects/f1-money-race",
    links: [{ label: "Case Study →", href: "/projects/f1-money-race" }],
    category: "Lab",
    thumbnail: (
      <div className="w-full h-full overflow-hidden">
        <video
          src="/moneyRace/screen-recordingV2.mov"
          autoPlay
          muted
          loop
          playsInline
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
    ),
  },
  {
    title: "Payzeep Mobile App (Android & iOS)",
    year: 2024,
    description:
      "Mobile command centre for Nigeria's 1.5M+ agency banking agents. Real-time network intelligence, progressive KYC, and commission management.",
    href: "/projects/paymi-agent",
    links: [{ label: "Case Study →", href: "/projects/paymi-agent", locked: true }],
    category: "Mobile Apps",
    thumbnail: (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <div className="w-full h-full relative overflow-hidden bg-[#0b1120]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/paymi%20app/mainHome.png"
            alt="Paymi Agent mobile app"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
          />
        </div>
        <LockBadge />
      </div>
    ),
  },
  {
    title: "PayZeep Merchant Portal",
    year: 2024,
    description:
      "Merchant-facing payments dashboard focused on onboarding clarity, transaction trust, and discoverable payment tools.",
    href: "/projects/payzeep-merchant-portal",
    links: [{ label: "Case Study →", href: "/projects/payzeep-merchant-portal", locked: true }],
    category: "Web App",
    thumbnail: (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <div className="w-full h-full overflow-hidden" style={{ background: "#eeeaff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/merchantPortal/dashboard/merchant%20portal-mockup.png"
            alt="PayZeep Merchant Portal"
            style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
          />
        </div>
        <LockBadge light />
      </div>
    ),
  },
  {
    title: "PayZeep Merchant Admin",
    year: 2024,
    description:
      "Internal operations platform for merchant compliance, approvals, permissions, and terminal management.",
    href: "/projects/payzeep-merchant-admin",
    links: [{ label: "Case Study →", href: "/projects/payzeep-merchant-admin", locked: true }],
    category: "Web App",
    thumbnail: (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <div className="w-full h-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/merchantAdmin/merchantAdmin_HomeMockup.jpeg"
            alt="PayZeep Merchant Admin"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
        <LockBadge />
      </div>
    ),
  },
  {
    title: "SafePulse",
    year: 2026,
    description:
      "Civic safety intelligence platform for browsing verified incidents, reporting with KYC, and exploring risk patterns across Nigeria.",
    href: "/projects/safepulse",
    links: [{ label: "Case Study →", href: "/projects/safepulse" }],
    category: "Web App",
    thumbnail: (
      <div className="w-full h-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/safePulse/historical_data_mockup.jpeg"
          alt="SafePulse"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 70%", display: "block" }}
        />
      </div>
    ),
  },
  {
    title: "PayZeep Checkout",
    year: 2025,
    description:
      "Payment checkout widget designed around card, transfer, USSD, QR, and bank flows with equal trust and clarity.",
    href: "/projects/payzeep-checkout",
    links: [{ label: "Case Study →", href: "/projects/payzeep-checkout", locked: true }],
    category: "Web App",
    thumbnail: (
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <CheckoutThumbnailAnim />
        <LockBadge />
      </div>
    ),
  },
  {
    title: "PayZeep API Docs",
    year: 2024,
    description:
      "Developer documentation portal for PayZeep's payment API — designed around the developer's first 60 seconds, not the spec.",
    href: "/projects/payzeep-api-docs",
    links: [{ label: "Case Study →", href: "/projects/payzeep-api-docs" }],
    category: "Web App",
    thumbnail: (
      <div className="w-full h-full bg-[#0b0f1e] flex items-center justify-center px-5 relative overflow-hidden">
        <div className="absolute inset-0" style={{
          backgroundImage: "linear-gradient(rgba(44,58,223,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(44,58,223,0.06) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }} />
        <div style={{ display: "flex", gap: 10, width: "100%", maxWidth: 220, height: 160, padding: "12px 0", position: "relative" }}>
          <div style={{ width: 52, flexShrink: 0, display: "flex", flexDirection: "column", gap: 6, paddingTop: 4 }}>
            {[{ w: 40, active: true }, { w: 36, active: false }, { w: 44, active: false }, { w: 32, active: false }, { w: 42, active: false }, { w: 38, active: false }].map((item, i) => (
              <div key={i} style={{ height: 5, width: item.w, borderRadius: 3, background: item.active ? "#2C3ADF" : "rgba(255,255,255,0.08)" }} />
            ))}
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6, paddingTop: 4 }}>
            <div style={{ height: 5, width: "55%", background: "rgba(44,58,223,0.8)", borderRadius: 3 }} />
            <div style={{ height: 4, width: "90%", background: "rgba(255,255,255,0.08)", borderRadius: 3 }} />
            <div style={{ height: 4, width: "75%", background: "rgba(255,255,255,0.06)", borderRadius: 3 }} />
            <div style={{ background: "#141927", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6, padding: "8px 10px", marginTop: 4 }}>
              <div style={{ height: 3.5, width: "80%", background: "#79c0ff", borderRadius: 2, marginBottom: 4, opacity: 0.8 }} />
              <div style={{ height: 3.5, width: "60%", background: "#ffa657", borderRadius: 2, marginBottom: 4, opacity: 0.8 }} />
              <div style={{ height: 3.5, width: "70%", background: "#d2a8ff", borderRadius: 2, opacity: 0.8 }} />
            </div>
            <div style={{ height: 4, width: "85%", background: "rgba(255,255,255,0.06)", borderRadius: 3 }} />
          </div>
        </div>
        <div style={{ position: "absolute", top: 14, right: 14 }}>
          <span style={{ fontSize: 8, fontWeight: 600, color: "#7b8ef7", background: "rgba(44,58,223,0.15)", border: "1px solid rgba(44,58,223,0.3)", padding: "2px 7px", borderRadius: 20, letterSpacing: "0.02em" }}>Redocly</span>
        </div>
        <div style={{ position: "absolute", bottom: 14, left: 14 }}>
          <span style={{ fontSize: 8, color: "rgba(255,255,255,0.25)", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "monospace" }}>DevX · API Docs</span>
        </div>
      </div>
    ),
  },
  {
    title: "Peer Virtual Cards",
    year: 2025,
    description:
      "New look for Peer's Virtual Cards — vibrant, built around how users actually spend.",
    links: [{ label: "🔒 Read Case Study", href: "#" }],
    category: "Lab",
    thumbnail: (
      <div className="w-full h-full bg-[#edf0f4] flex items-center justify-end pr-8">
        <div className="bg-white rounded-xl shadow-sm px-4 py-3 w-36">
          <p className="text-[8px] text-[#111]/30 tracking-widest uppercase mb-1">BALANCE</p>
          <p className="text-lg font-medium text-[#111] tracking-tight">$481,296</p>
          <div className="mt-3 flex gap-1">
            <div className="h-1.5 w-10 rounded-full bg-[#e2e6ed]" />
            <div className="h-1.5 w-6 rounded-full bg-[#e2e6ed]" />
            <div className="h-1.5 w-8 rounded-full bg-[#e2e6ed]" />
          </div>
          <div className="mt-1 flex gap-1">
            <div className="h-1.5 w-8 rounded-full bg-[#e2e6ed]" />
            <div className="h-1.5 w-10 rounded-full bg-[#e2e6ed]" />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Blueprint Savings",
    year: 2024,
    description:
      "Savings product redesign through spatial metaphors and micro-progress.",
    links: [{ label: "Case Study →", href: "#" }],
    category: "Lab",
    thumbnail: (
      <div className="w-full h-full bg-[#0d0d0d] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 rounded-full border border-white/5" style={{ margin: "24px" }} />
        <div className="absolute inset-0 rounded-full border border-white/5" style={{ margin: "44px" }} />
        <div className="absolute inset-0 rounded-full border border-white/5" style={{ margin: "64px" }} />
        <div className="w-14 h-14 rounded-full bg-[#3b5bdb] flex items-center justify-center z-10">
          <span className="text-white text-lg font-medium">₦</span>
        </div>
      </div>
    ),
  },
  {
    title: "Chainrails",
    year: 2025,
    description:
      "SDK payment interface — pay from any chain, any token. No checking or swapping.",
    links: [
      { label: "Case Study →", href: "#" },
      { label: "Live ↗", href: "#" },
    ],
    category: "Lab",
    thumbnail: (
      <div className="w-full h-full bg-[#f0ede6] flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-sm px-6 py-5 w-52 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#e8e4dc]" />
            <div>
              <p className="text-[10px] text-[#111]/60 leading-none">Oritrus</p>
              <p className="text-[9px] text-[#111]/30">oxefar5</p>
            </div>
          </div>
          <div>
            <p className="text-[9px] text-[#111]/40 mb-0.5">Amount</p>
            <p className="text-xl font-medium text-[#111]">$100.00</p>
          </div>
          <button className="w-full bg-[#111] text-white text-[10px] rounded-full py-2">
            Pay with Crypto
          </button>
        </div>
      </div>
    ),
  },
  {
    title: "DriveVault — Driver",
    year: 2025,
    description:
      "Ride-hailing driver app for Lagos — real-time demand intelligence, minimum price control, and per-trip earnings transparency.",
    href: "/projects/drivevault-driver",
    links: [{ label: "Case Study →", href: "/projects/drivevault-driver" }],
    category: "Mobile Apps",
    thumbnail: (
      <div className="w-full h-full bg-[#0a0e1a] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 60% 30%, rgba(234,179,8,0.08) 0%, transparent 65%)" }} />
        <div style={{ width: 78, height: 140, background: "#111827", borderRadius: 18, border: "1.5px solid rgba(255,255,255,0.08)", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 20px 48px rgba(0,0,0,0.7)" }}>
          <div style={{ height: 8, background: "#0d1117" }} />
          <div style={{ padding: "8px 10px 4px" }}>
            <div style={{ fontSize: 5, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", marginBottom: 2 }}>TODAY'S EARNINGS</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#eab308", letterSpacing: "-0.03em" }}>₦85,000</div>
          </div>
          <div style={{ margin: "2px 8px 6px", background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.25)", borderRadius: 20, padding: "3px 8px", display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#22c55e" }} />
            <span style={{ fontSize: 5, color: "#22c55e", fontWeight: 600, letterSpacing: "0.04em" }}>ONLINE</span>
          </div>
          <div style={{ margin: "0 6px 6px", background: "#1a2035", border: "1px solid rgba(234,179,8,0.15)", borderRadius: 8, padding: "7px 8px" }}>
            <div style={{ fontSize: 4.5, color: "#eab308", fontWeight: 700, letterSpacing: "0.06em", marginBottom: 3 }}>OPPORTUNITY</div>
            <div style={{ fontSize: 5.5, color: "#fff", fontWeight: 600, marginBottom: 2 }}>Concert · National Stadium</div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 4.5, color: "rgba(255,255,255,0.4)" }}>1.8× surge</span>
              <span style={{ fontSize: 4.5, color: "#eab308" }}>+₦200/trip</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, padding: "0 6px" }}>
            {[["7", "Trips"], ["4.5★", "Rating"], ["₦12k", "Potential"]].map(([v, l]) => (
              <div key={l} style={{ flex: 1, background: "#1a2035", borderRadius: 6, padding: "5px 4px", textAlign: "center" }}>
                <div style={{ fontSize: 6, fontWeight: 700, color: "#fff" }}>{v}</div>
                <div style={{ fontSize: 4, color: "rgba(255,255,255,0.3)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 14, left: 14 }}>
          <span style={{ fontSize: 8, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "monospace" }}>Driver · iOS</span>
        </div>
        <div style={{ position: "absolute", top: 14, right: 14 }}>
          <span style={{ fontSize: 8, fontWeight: 600, color: "#eab308", background: "rgba(234,179,8,0.1)", border: "1px solid rgba(234,179,8,0.2)", padding: "2px 7px", borderRadius: 20 }}>Lagos-first</span>
        </div>
      </div>
    ),
  },
  {
    title: "DriveVault — Rider",
    year: 2025,
    description:
      "Ride-hailing rider app for Lagos — price transparency, Ride for Someone, scheduled rides, and safety tools that aren't buried in settings.",
    href: "/projects/drivevault-rider",
    links: [{ label: "Case Study →", href: "/projects/drivevault-rider" }],
    category: "Mobile Apps",
    thumbnail: (
      <div className="w-full h-full bg-[#f5f4f0] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 40% 60%, rgba(59,130,246,0.06) 0%, transparent 60%)" }} />
        <div style={{ width: 78, height: 140, background: "#fff", borderRadius: 18, border: "1px solid rgba(0,0,0,0.08)", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 12px 36px rgba(0,0,0,0.12)" }}>
          <div style={{ height: 8, background: "#fafafa", borderBottom: "1px solid rgba(0,0,0,0.04)" }} />
          <div style={{ padding: "7px 10px 4px" }}>
            <div style={{ fontSize: 6, color: "#111", fontWeight: 600 }}>Good morning, Chidi 👋</div>
          </div>
          <div style={{ margin: "0 7px 6px", background: "#f4f4f4", borderRadius: 8, padding: "5px 8px", display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", border: "1.5px solid #3b82f6" }} />
            <div style={{ height: 3, flex: 1, background: "rgba(0,0,0,0.1)", borderRadius: 2 }} />
          </div>
          <div style={{ display: "flex", gap: 4, padding: "0 7px 5px" }}>
            {["🏠 Home", "💼 Work"].map(label => (
              <div key={label} style={{ flex: 1, background: "#f0f4ff", border: "1px solid rgba(59,130,246,0.15)", borderRadius: 6, padding: "4px 0", textAlign: "center", fontSize: 4.5, color: "#3b82f6", fontWeight: 500 }}>{label}</div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 4, padding: "0 7px 5px" }}>
            {["Schedule →", "For Someone →"].map(a => (
              <div key={a} style={{ flex: 1, background: "#f9f9f9", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 6, padding: "4px 3px", textAlign: "center", fontSize: 4, color: "#555" }}>{a}</div>
            ))}
          </div>
          <div style={{ margin: "0 7px", background: "#f0f7ff", border: "1px solid rgba(59,130,246,0.15)", borderRadius: 8, padding: "6px 8px" }}>
            <div style={{ fontSize: 4.5, color: "#3b82f6", fontWeight: 700, letterSpacing: "0.04em", marginBottom: 3 }}>ECONOMY · 5 min</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 7, fontWeight: 700, color: "#111" }}>₦6,200</span>
              <span style={{ fontSize: 4, color: "#22c55e", fontWeight: 600 }}>Save ₦1,000</span>
            </div>
            <div style={{ fontSize: 4, color: "rgba(0,0,0,0.35)", marginTop: 2 }}>Others: ₦7,200–₦9,500</div>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 14, left: 14 }}>
          <span style={{ fontSize: 8, color: "rgba(0,0,0,0.25)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "monospace" }}>Rider · iOS</span>
        </div>
        <div style={{ position: "absolute", top: 14, right: 14 }}>
          <span style={{ fontSize: 8, fontWeight: 600, color: "#3b82f6", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", padding: "2px 7px", borderRadius: 20 }}>Lagos-first</span>
        </div>
      </div>
    ),
  },
  {
    title: "AI-Powered Accountability Dashboard",
    year: 2026,
    description:
      "I fed 12 days of WhatsApp messages into Claude, GPT-4o, and Gemini. What came out was a live behavioural analytics system for 12 members.",
    href: "/projects/accountability-dashboard",
    links: [{ label: "Case Study →", href: "/projects/accountability-dashboard" }],
    category: "Lab",
    thumbnail: (
      <div className="w-full h-full overflow-hidden bg-[#0a0a0a]">
        <video
          src="/accountability/accountability.mp4"
          autoPlay muted loop playsInline
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
    ),
  },
  {
    title: "Flux",
    year: 2025,
    description:
      "AI agent orchestration dashboard — design and frontend engineering. Built in Next.js.",
    href: "/projects/flux",
    links: [{ label: "View Project →", href: "/projects/flux" }],
    category: "Lab",
    thumbnail: (
      <div style={{ width: "100%", aspectRatio: "4 / 3.2", borderRadius: 10, overflow: "hidden", position: "relative" }}>
        <Image
          src="/flux/flux-preview.png"
          alt="Flux — AI agent orchestration dashboard"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          style={{ objectFit: "cover", objectPosition: "top" }}
        />
      </div>
    ),
  },
  {
    title: "Wearable Fall Detection",
    year: 2024,
    description:
      "Designed and built a wearable fall detection system for elderly patients. 93% accuracy, 200 real-world tests, 7-step validation chain. Final year thesis.",
    href: "/hci/fall-detection",
    links: [{ label: "Case Study →", href: "/hci/fall-detection" }],
    category: "HCI",
    thumbnail: (
      <div className="w-full h-full bg-[#0d1117] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        <div style={{ width: 64, height: 82, background: "#1a1f2e", borderRadius: 12, border: "1.5px solid rgba(255,255,255,0.12)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, position: "relative", boxShadow: "0 8px 32px rgba(0,0,0,0.6)" }}>
          <div style={{ width: 20, height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 4, position: "absolute", top: 8 }} />
          <div style={{ width: 22, height: 22, borderRadius: "50%", border: "1.5px solid rgba(99,179,237,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#63b3ed", boxShadow: "0 0 8px #63b3ed" }} />
          </div>
          <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
          </div>
          <div style={{ width: 32, height: 3, background: "rgba(255,255,255,0.07)", borderRadius: 3, position: "absolute", bottom: 10 }} />
        </div>
        <div style={{ position: "absolute", width: 90, height: 110, border: "1px solid rgba(99,179,237,0.08)", borderRadius: 18, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 14, left: 14 }}>
          <span style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "monospace" }}>HCI · WEARABLE · EE</span>
        </div>
        <div style={{ position: "absolute", top: 14, right: 14 }}>
          <span style={{ fontSize: 9, fontWeight: 500, color: "#63b3ed", background: "rgba(99,179,237,0.1)", border: "1px solid rgba(99,179,237,0.2)", padding: "2px 7px", borderRadius: 20, letterSpacing: "0.02em" }}>93%</span>
        </div>
      </div>
    ),
  },
  {
    title: "Decision Fatigue Study",
    year: 2024,
    description:
      "HCI research into how information density affects user confidence in fintech onboarding.",
    links: [{ label: "Read Paper →", href: "#" }],
    category: "HCI",
    thumbnail: (
      <div className="w-full h-full bg-[#f5f0e8] flex flex-col justify-center px-6">
        <span className="text-[9px] tracking-widest text-[#9b6b2f] uppercase mb-4">HCI RESEARCH</span>
        <p className="text-sm font-medium text-[#111] leading-snug max-w-[26ch]">
          How information density drives decision fatigue in mobile banking
        </p>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <div>
            <p className="text-[9px] text-[#111]/30 uppercase tracking-widest mb-0.5">Participants</p>
            <p className="text-xs text-[#111]/60">N = 48</p>
          </div>
          <div>
            <p className="text-[9px] text-[#111]/30 uppercase tracking-widest mb-0.5">Method</p>
            <p className="text-xs text-[#111]/60">Mixed methods</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Design System — DP",
    year: 2025,
    description:
      "Full component library and token system for a fintech startup across 3 products.",
    links: [{ label: "Case Study →", href: "#" }],
    category: "Web App",
    thumbnail: (
      <div className="w-full h-full bg-[#0a0a0a] flex items-center justify-center relative">
        <div className="flex flex-col items-center">
          <span className="text-white text-5xl font-bold tracking-tight leading-none">DP.</span>
          <span className="mt-2 bg-[#f5c518] text-[#0a0a0a] text-[9px] font-medium px-2 py-0.5 rounded-full tracking-wider">DESIGN SYSTEM</span>
        </div>
        <div className="absolute bottom-4 right-4">
          <span className="text-white/15 text-xs">2025</span>
        </div>
      </div>
    ),
  },
  {
    title: "Bop",
    year: 2026,
    description:
      "Tap phones to send a UK bank transfer, no sort codes. Designed the app and brand, built it in Expo, and made it playable on its own website.",
    href: "/projects/bop",
    links: [{ label: "Case Study →", href: "/projects/bop" }],
    category: "Side Projects",
    thumbnail: (
      <div className="w-full h-full overflow-hidden" style={{ background: "#b0a3ff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/bop-app/web-hero.png"
          alt="Bop website hero with three phones"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", display: "block" }}
        />
      </div>
    ),
  },
  {
    title: "Bunmi & Divine",
    year: 2026,
    description:
      "My sister's wedding: public site, private invitations, a no-code admin and a gate check-in app. 396 guests, 9 guest lists, 29 tables.",
    href: "/projects/bunmi-and-divine",
    links: [{ label: "Case Study →", href: "/projects/bunmi-and-divine" }],
    category: "Side Projects",
    thumbnail: (
      <div className="w-full h-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/wedding/01-home-desktop.webp"
          alt="Bunmi & Divine wedding website"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", display: "block" }}
        />
      </div>
    ),
  },
  {
    title: "Trust Me",
    year: 2026,
    description:
      "A 3D social-deduction game about AI misalignment. Four helpful robots, one secretly cheating. Built for Mangrove's AI safety game hackathon.",
    href: "/projects/trust-me",
    links: [{ label: "Case Study →", href: "/projects/trust-me" }],
    category: "Side Projects",
    thumbnail: (
      <div className="w-full h-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/trust-me/01-title.webp"
          alt="Trust Me game title screen"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
        />
      </div>
    ),
  },
  {
    title: "Family Wallet",
    year: 2026,
    description:
      "One wallet, many AI helpers. A parent dashboard and teen app, synced live, for controlling AI agents that spend money. ProductTank Build-a-thon.",
    href: "/projects/family-wallet",
    links: [{ label: "Case Study →", href: "/projects/family-wallet" }],
    category: "Side Projects",
    thumbnail: (
      <div className="w-full h-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/family-wallet/01-overview.webp"
          alt="Family Wallet dashboard and phone app"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top", display: "block" }}
        />
      </div>
    ),
  },
];

const FILTER_ORDER = ["Mobile Apps", "Web App", "Lab", "HCI", "Side Projects"];

export const filters = [
  { label: "All", count: projects.length },
  ...FILTER_ORDER.map((label) => ({ label, count: projects.filter((p) => p.category === label).length })),
];
