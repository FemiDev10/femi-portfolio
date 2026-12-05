import type { CSSProperties, ReactNode } from "react";
import type { ScreenDef } from "@/components/cs/types";
import { SAFE_TOP, SAFE_BOTTOM, SCREEN_W } from "@/components/cs/Phone";
import {
  ChevronLeft, ChevronRight, Share, Search, CircleEllipsis, PenTool, Volume2, Video, MicOff, UserPlus, Phone,
  Grip, Lock, RotateCw, Plus, Mic, User, Delete, Smile, Ellipsis,
} from "lucide-react";

/* Owned by the before-screens agent. The baseline "today" experience: neutral system UI and a
   generic, fictional hospital (Northgate General). No Sooner tokens, no NHS branding. */

const SYS = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', sans-serif";
const BLUE = "#007AFF";
const GREY = "#8E8E93";
const LABEL = "#000";
const SEP = "rgba(60,60,67,.18)";
const SW = 1.75;

function Root({ bg, children, style }: { bg: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: bg, fontFamily: SYS, color: LABEL, ...style }}>
      {children}
    </div>
  );
}

/** A black redaction bar, as on a shared example letter. */
const Redact = ({ w, h = 9 }: { w: number; h?: number }) => (
  <span style={{ display: "inline-block", width: w, height: h, background: "#1d1d1f", verticalAlign: "-1px", borderRadius: 1 }} />
);

/* ─────────────────────────── 1. Referral letter (Files / Quick Look) ─────────────────────────── */

const PAGE_W = 595; // A4 at 72dpi, scaled down to fit the phone
const PAGE_H = 842;

function LetterPage() {
  const p: CSSProperties = { margin: "0 0 9px", lineHeight: 1.42 };
  return (
    <div
      style={{
        width: PAGE_W, height: PAGE_H, padding: "46px 54px", fontFamily: "Arial, Helvetica, sans-serif", fontSize: 10.5, color: "#222",
        background: "linear-gradient(172deg, #fbfaf7 0%, #f6f5f1 55%, #eeede8 100%)", position: "relative",
      }}
    >
      {/* letterhead */}
      <div className="flex justify-between" style={{ borderBottom: "1.5px solid #555", paddingBottom: 10 }}>
        <div>
          <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: "-0.01em", color: "#111" }}>Northgate General Hospital</div>
          <div style={{ fontSize: 11, marginTop: 2, color: "#444" }}>Trauma and Orthopaedics · Patient Access Team</div>
        </div>
        <div style={{ fontSize: 8.5, textAlign: "right", lineHeight: 1.45, color: "#444" }}>
          Northgate General Hospital<br />Beckett Road<br />Leeds LS9 7QT<br />Booking line: 0113 496 0721<br />Mon to Fri, 9am to 4pm
        </div>
      </div>

      {/* refs + address */}
      <div className="flex justify-between" style={{ marginTop: 22 }}>
        <div style={{ fontSize: 10.5, lineHeight: 1.5 }}>
          <div>Mrs M <Redact w={62} /></div>
          <div><Redact w={110} /></div>
          <div><Redact w={84} /></div>
          <div>Leeds</div>
          <div>LS<Redact w={34} /></div>
        </div>
        <table style={{ fontSize: 9, borderCollapse: "collapse", lineHeight: 1.5 }}>
          <tbody>
            {[
              ["Date", "16 March 2026"],
              ["Hospital number", "4829 1036"],
              ["NHS number", "*** *** 6614"],
              ["Our ref", "TO/RTT/88213/MB"],
              ["Consultant", "Mr A. Okafor"],
              ["Clinic", "T&O Knee (Routine)"],
            ].map(([k, v]) => (
              <tr key={k}>
                <td style={{ paddingRight: 10, color: "#555" }}>{k}:</td>
                <td style={{ fontWeight: 700 }}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 24, fontWeight: 700, fontSize: 11 }}>RE: Acknowledgement of referral, Trauma and Orthopaedics</div>

      <div style={{ marginTop: 12 }}>
        <p style={p}>Dear Mrs <Redact w={48} />,</p>
        <p style={p}>
          We have received your referral from your GP, Dr S. Patel, dated 14 March 2026, to our Trauma and Orthopaedic service. Your
          referral has been reviewed and you have been added to our waiting list for a routine outpatient appointment.
        </p>
        <p style={p}>
          We will contact you when an appointment becomes available. You will be contacted in due course. Appointments are allocated
          according to clinical priority and the date of referral. Please do not contact the department about your waiting time, as
          staff are unable to give an expected date.
        </p>
        <p style={p}>
          From time to time we may contact you by letter or text message to check that you still require your appointment. If you do
          not respond within the time stated, you may be removed from the waiting list and referred back to your GP.
        </p>
        <p style={p}>
          If your condition gets worse while you are waiting, please contact your GP. If you change your address or telephone number,
          or no longer require treatment, please inform the Patient Access Team quoting your hospital number above.
        </p>
        <p style={p}>
          Please note that if you cancel or fail to attend two appointments, you may be discharged back to the care of your GP in line
          with the Trust&rsquo;s Access Policy.
        </p>
        <p style={{ ...p, marginTop: 16 }}>Yours sincerely</p>
        <p style={{ ...p, marginTop: 22, marginBottom: 0, fontWeight: 700 }}>Patient Access Team</p>
        <p style={{ ...p, margin: 0 }}>Trauma and Orthopaedics</p>
      </div>

      <div style={{ marginTop: 26, fontSize: 8, color: "#555", lineHeight: 1.45 }}>
        cc: Dr S. Patel, Harehills Lane Surgery
        <br />This letter has been sent electronically and is valid without a signature. If you need this letter in another format or language, please call the number above.
      </div>

      <div className="flex justify-between" style={{ position: "absolute", left: 54, right: 54, bottom: 28, fontSize: 7.5, color: "#777", borderTop: "0.75px solid #bbb", paddingTop: 5 }}>
        <span>PAS/OPD/ACK03 v4.2</span>
        <span>Page 1 of 2</span>
      </div>
    </div>
  );
}

function BeforeLetter() {
  const pageW = SCREEN_W - 28;
  const s = pageW / PAGE_W;
  return (
    <Root bg="#d9d9de">
      {/* nav bar */}
      <div className="absolute inset-x-0 top-0 z-10" style={{ paddingTop: SAFE_TOP, background: "rgba(249,249,249,.94)", borderBottom: `0.5px solid ${SEP}` }}>
        <div className="relative flex items-center justify-between" style={{ height: 48, padding: "0 16px" }}>
          <span style={{ fontSize: 17, color: BLUE, fontWeight: 600 }}>Done</span>
          <div className="absolute left-1/2 -translate-x-1/2 text-center" style={{ lineHeight: 1.2 }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Scan 16 Mar 2026</div>
            <div style={{ fontSize: 11, color: GREY }}>PDF Document · 412 KB</div>
          </div>
          <span className="flex items-center gap-[18px]" style={{ color: BLUE }}>
            <Search size={21} strokeWidth={SW} />
            <CircleEllipsis size={22} strokeWidth={SW} />
          </span>
        </div>
      </div>

      {/* pages */}
      <div className="absolute" style={{ top: SAFE_TOP + 48 + 14, left: 14 }}>
        <div
          style={{
            width: pageW, height: PAGE_H * s, overflow: "hidden", transform: "rotate(-0.35deg)",
            boxShadow: "0 1px 3px rgba(0,0,0,.18), 0 6px 18px rgba(0,0,0,.08)",
          }}
        >
          <div style={{ transform: `scale(${s})`, transformOrigin: "top left" }}>
            <LetterPage />
          </div>
          {/* scan shading: a soft shadow from the fold and uneven light */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 47%, rgba(0,0,0,.035) 50%, rgba(0,0,0,0) 53%), radial-gradient(120% 80% at 20% 10%, rgba(255,255,255,.0), rgba(0,0,0,.05))" }} />
        </div>
        <div style={{ width: pageW, height: 150, marginTop: 14, background: "#f8f7f3", boxShadow: "0 1px 3px rgba(0,0,0,.18)", padding: "28px 33px", fontFamily: "Arial, Helvetica, sans-serif" }}>
          <div style={{ fontSize: 6.5, fontWeight: 700, color: "#333" }}>Important information about your waiting list entry</div>
          {[92, 100, 96, 64, 0, 98, 88].map((w, i) => (
            <div key={i} style={{ width: `${w}%`, height: 3.2, background: w ? "#c9c8c4" : "transparent", marginTop: 5, borderRadius: 1 }} />
          ))}
        </div>
      </div>

      {/* page indicator */}
      <div className="absolute z-10" style={{ left: "50%", transform: "translateX(-50%)", bottom: SAFE_BOTTOM + 50 + 14, background: "rgba(60,60,67,.55)", color: "#fff", fontSize: 12, fontWeight: 600, padding: "3px 9px", borderRadius: 8 }}>
        1 of 2
      </div>

      {/* bottom toolbar */}
      <div className="absolute inset-x-0 bottom-0 z-10" style={{ paddingBottom: SAFE_BOTTOM, background: "rgba(249,249,249,.94)", borderTop: `0.5px solid ${SEP}` }}>
        <div className="flex items-center justify-between" style={{ height: 50, padding: "0 22px", color: BLUE }}>
          <Share size={22} strokeWidth={SW} />
          <PenTool size={21} strokeWidth={SW} />
        </div>
      </div>
    </Root>
  );
}

/* ─────────────────────────── 2. Validation text (Messages) ─────────────────────────── */

const KEY_BG = "#fff";
function Key({ children, w, dark, style }: { children: ReactNode; w?: number; dark?: boolean; style?: CSSProperties }) {
  return (
    <span
      className="flex items-center justify-center"
      style={{
        width: w, flex: w ? undefined : 1, height: 42, borderRadius: 6, background: dark ? "#abb0ba" : KEY_BG,
        boxShadow: "0 1px 0 rgba(0,0,0,.3)", fontSize: 22, fontWeight: 400, color: "#000", ...style,
      }}
    >
      {children}
    </span>
  );
}

function Keyboard() {
  const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
  return (
    <div className="absolute inset-x-0 bottom-0" style={{ background: "#d1d4da", padding: "8px 3px 0", height: 291 }}>
      {/* predictive bar */}
      <div className="flex items-center" style={{ height: 36, marginBottom: 8, fontSize: 16, color: "#000" }}>
        {["“YES”", "Yes", "YES!"].map((w, i) => (
          <span key={w} className="flex flex-1 items-center justify-center" style={{ borderLeft: i ? "1px solid rgba(0,0,0,.15)" : "none", height: 22 }}>{w}</span>
        ))}
      </div>
      <div className="flex flex-col gap-[11px]">
        <div className="flex gap-[6px]">{rows[0].split("").map((k) => <Key key={k}>{k}</Key>)}</div>
        <div className="flex gap-[6px]" style={{ padding: "0 19px" }}>{rows[1].split("").map((k) => <Key key={k}>{k}</Key>)}</div>
        <div className="flex gap-[6px]">
          <Key w={44} dark style={{ marginRight: 8 }}>
            <svg width="18" height="17" viewBox="0 0 18 17" aria-hidden><path d="M9 1 1.5 9H5.5v7h7V9h4z" fill="none" stroke="#000" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          </Key>
          {rows[2].split("").map((k) => <Key key={k}>{k}</Key>)}
          <Key w={44} dark style={{ marginLeft: 8 }}><Delete size={21} strokeWidth={SW} /></Key>
        </div>
        <div className="flex gap-[6px]">
          <Key w={92} dark style={{ fontSize: 16 }}>123</Key>
          <Key style={{ fontSize: 16 }}>space</Key>
          <Key w={92} dark style={{ fontSize: 16 }}>return</Key>
        </div>
      </div>
      <div className="flex justify-between" style={{ padding: "14px 22px 0", color: "#4b4f57" }}>
        <Smile size={25} strokeWidth={1.5} />
        <Mic size={25} strokeWidth={1.5} />
      </div>
    </div>
  );
}

function Bubble({ children }: { children: ReactNode }) {
  return (
    <div className="relative" style={{ maxWidth: 282, background: "#e9e9eb", borderRadius: 19, padding: "8px 13px 9px", fontSize: 17, lineHeight: "22px", letterSpacing: "-0.01em" }}>
      {children}
    </div>
  );
}

function BeforeSms() {
  return (
    <Root bg="#fff">
      {/* header */}
      <div className="absolute inset-x-0 top-0 z-10" style={{ paddingTop: SAFE_TOP, background: "rgba(247,247,247,.9)", backdropFilter: "blur(24px) saturate(180%)", WebkitBackdropFilter: "blur(24px) saturate(180%)", borderBottom: `0.5px solid ${SEP}` }}>
        <div className="relative flex flex-col items-center" style={{ height: 86 }}>
          <span className="absolute flex items-center" style={{ left: 8, top: 14, color: BLUE }}>
            <ChevronLeft size={30} strokeWidth={2.25} />
            <span className="flex items-center justify-center" style={{ minWidth: 23, height: 19, borderRadius: 10, background: BLUE, color: "#fff", fontSize: 13, fontWeight: 600, padding: "0 6px", marginLeft: -2 }}>3</span>
          </span>
          <span className="flex items-center justify-center" style={{ width: 52, height: 52, borderRadius: 26, marginTop: 4, background: "linear-gradient(180deg,#a5abb7,#858a95)" }}>
            <User size={32} strokeWidth={0} fill="#fff" color="#fff" />
          </span>
          <span className="flex items-center" style={{ fontSize: 12, marginTop: 5 }}>
            NorthgateGH <ChevronRight size={12} strokeWidth={2.5} color={GREY} style={{ marginLeft: 1 }} />
          </span>
        </div>
      </div>

      {/* thread */}
      <div className="absolute inset-x-0" style={{ bottom: 291 + 50 + 10, padding: "0 14px" }}>
        <p className="text-center" style={{ fontSize: 11, color: GREY, lineHeight: 1.35 }}>
          Text Message · SMS<br /><span style={{ fontWeight: 600 }}>28 Aug</span> at 08:02
        </p>
        <div style={{ marginTop: 8 }}>
          <Bubble>Northgate General Hospital: Reminder of your appointment at Outpatients T&amp;O on 02/09/26 at 09:40. To cancel call 0113 496 0721. Do not reply.</Bubble>
        </div>
        <p className="text-center" style={{ fontSize: 11, color: GREY, marginTop: 18 }}>
          <span style={{ fontWeight: 600 }}>Today</span> 10:14
        </p>
        <div style={{ marginTop: 8 }}>
          <Bubble>
            Northgate General Hospital: You are on our waiting list for Trauma &amp; Orthopaedics. Reply YES if you still need your
            appointment or NO if not. If we do not hear from you in 14 days you may be removed from the list.
          </Bubble>
        </div>
        <p className="text-center" style={{ fontSize: 12, color: GREY, marginTop: 14, lineHeight: 1.35 }}>
          The sender is not in your contact list.<br /><span style={{ color: BLUE }}>Report Junk</span>
        </p>
      </div>

      {/* compose bar */}
      <div className="absolute inset-x-0 flex items-center gap-[8px]" style={{ bottom: 291, padding: "6px 10px 8px", background: "#fff" }}>
        <span className="flex items-center justify-center" style={{ width: 34, height: 34, borderRadius: 17, background: "#e9e9eb", color: "#7d7d82" }}>
          <Plus size={20} strokeWidth={2.25} />
        </span>
        <div className="flex flex-1 items-center justify-between" style={{ height: 36, borderRadius: 18, border: "1px solid #c8c8cc", padding: "0 4px 0 13px" }}>
          <span style={{ fontSize: 17 }}>
            YES<span style={{ display: "inline-block", width: 2, height: 21, background: BLUE, verticalAlign: "-4px", marginLeft: 1, borderRadius: 1 }} />
          </span>
          <span className="flex items-center justify-center" style={{ width: 28, height: 28, borderRadius: 14, background: "#34C759", color: "#fff" }}>
            <svg width="14" height="15" viewBox="0 0 14 15" aria-hidden><path d="M7 13.5V2M2 6.5 7 1.5l5 5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>
      </div>

      <Keyboard />
    </Root>
  );
}

/* ─────────────────────────── Safari chrome (shared by the web views) ─────────────────────────── */

function SafariBar({ host }: { host: string }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-20" style={{ paddingBottom: SAFE_BOTTOM, background: "linear-gradient(180deg, rgba(242,242,247,0) 0%, rgba(242,242,247,.96) 24%)" }}>
      <div className="flex items-center gap-[10px]" style={{ padding: "12px 14px 6px" }}>
        <span className="flex items-center justify-center" style={{ width: 46, height: 46, borderRadius: 23, background: "rgba(255,255,255,.9)", boxShadow: "0 2px 10px rgba(0,0,0,.12)", color: "#111" }}>
          <ChevronLeft size={24} strokeWidth={2} />
        </span>
        <span className="flex flex-1 items-center justify-between" style={{ height: 46, borderRadius: 23, background: "rgba(255,255,255,.92)", boxShadow: "0 2px 10px rgba(0,0,0,.12)", padding: "0 16px", color: "#111" }}>
          <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.02em" }}>
            a<span style={{ fontSize: 18 }}>A</span>
          </span>
          <span className="flex items-center gap-[4px]" style={{ fontSize: 15 }}>
            <Lock size={11} strokeWidth={2.5} />{host}
          </span>
          <RotateCw size={16} strokeWidth={2} />
        </span>
        <span className="flex items-center justify-center" style={{ width: 46, height: 46, borderRadius: 23, background: "rgba(255,255,255,.9)", boxShadow: "0 2px 10px rgba(0,0,0,.12)", color: "#111" }}>
          <Ellipsis size={22} strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}

/** A fixed-width desktop page shrunk to the phone width, as a non-responsive site renders. */
function DesktopPage({ width, children, bg }: { width: number; children: ReactNode; bg: string }) {
  const s = SCREEN_W / width;
  return (
    <div className="absolute inset-x-0" style={{ top: SAFE_TOP, bottom: 0, overflow: "hidden", background: bg }}>
      <div style={{ width, transform: `scale(${s})`, transformOrigin: "top left", fontFamily: "Verdana, Tahoma, Geneva, sans-serif", color: "#333", fontSize: 12 }}>
        {children}
      </div>
    </div>
  );
}

const PORTAL_INK = "#4a1f3a"; // a dated aubergine house colour, deliberately not NHS blue

function PortalHeader({ active }: { active?: string }) {
  const tabs = ["Home", "Appointments", "Letters", "Messages", "My details", "Help"];
  return (
    <>
      <div className="flex items-end justify-between" style={{ padding: "14px 16px 10px", background: "#fff", borderBottom: `4px solid ${PORTAL_INK}` }}>
        <div className="flex items-center gap-[10px]">
          <span className="flex items-center justify-center" style={{ width: 34, height: 34, background: PORTAL_INK, color: "#fff", fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 700 }}>N</span>
          <div style={{ lineHeight: 1.15 }}>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 18, color: PORTAL_INK, fontWeight: 700 }}>Northgate General Hospital</div>
            <div style={{ fontSize: 10.5, color: "#777" }}>Patient Portal</div>
          </div>
        </div>
        {active ? (
          <div style={{ fontSize: 10.5, color: "#555", textAlign: "right" }}>
            Logged in as: <b>MRS M H*****</b> | <u style={{ color: "#1a4fa0" }}>Log out</u>
            <div style={{ color: "#999", marginTop: 2 }}>Last login: 02/09/2026 14:12</div>
          </div>
        ) : (
          <div style={{ fontSize: 10.5 }}><u style={{ color: "#1a4fa0" }}>Log in</u> | <u style={{ color: "#1a4fa0" }}>Help</u></div>
        )}
      </div>
      {active && (
        <div className="flex" style={{ background: "#e6e6e6", borderBottom: "1px solid #c4c4c4" }}>
          {tabs.map((t) => (
            <span key={t} style={{ padding: "7px 13px", fontSize: 11.5, background: t === active ? "#fff" : "transparent", fontWeight: t === active ? 700 : 400, borderRight: "1px solid #ccc", color: t === active ? "#222" : "#444" }}>
              {t}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

/* ─────────────────────────── 3. Generic patient portal ─────────────────────────── */

function Table({ head, rows }: { head: string[]; rows: (string | ReactNode)[][] }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11, border: "1px solid #c9c9c9" }}>
      <thead>
        <tr style={{ background: "#d9d9d9" }}>
          {head.map((h) => <th key={h} style={{ textAlign: "left", padding: "5px 7px", borderRight: "1px solid #c4c4c4", fontWeight: 700 }}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} style={{ background: i % 2 ? "#f3f3f3" : "#fff" }}>
            {r.map((c, j) => <td key={j} style={{ padding: "5px 7px", borderTop: "1px solid #ddd", borderRight: "1px solid #e2e2e2" }}>{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function BeforePortal() {
  const h2: CSSProperties = { fontSize: 13, fontWeight: 700, color: PORTAL_INK, margin: "18px 0 6px" };
  return (
    <Root bg="#fff">
      <DesktopPage width={600} bg="#fff">
        <PortalHeader active="Appointments" />
        <div style={{ padding: "10px 16px 0", fontSize: 10.5, color: "#777" }}>
          <u style={{ color: "#1a4fa0" }}>Home</u> &gt; Appointments
        </div>
        <div style={{ padding: "4px 16px" }}>
          <div style={{ margin: "6px 0 4px", padding: "7px 10px", border: "1px solid #e3a3a3", background: "#fdeeee", fontSize: 10.5, lineHeight: 1.5, color: "#7a1f1f" }}>
            <b>Planned maintenance:</b> the Patient Portal will be unavailable on Sunday 13/12/2026 between 00:00 and 06:00. We apologise for any inconvenience.
          </div>
          <div style={{ fontSize: 19, fontWeight: 400, color: "#222", margin: "12px 0 12px", fontFamily: "Georgia, serif" }}>My appointments</div>

          <div className="flex" style={{ borderBottom: "1px solid #aaa" }}>
            <span style={{ padding: "5px 14px", border: "1px solid #aaa", borderBottom: "1px solid #fff", marginBottom: -1, background: "#fff", fontWeight: 700, fontSize: 11.5 }}>Upcoming (0)</span>
            <span style={{ padding: "5px 14px", fontSize: 11.5, color: "#1a4fa0", textDecoration: "underline" }}>Past (3)</span>
          </div>
          <div style={{ border: "1px solid #aaa", borderTop: "none", padding: "16px 12px", background: "#fafafa", fontSize: 11.5, color: "#555" }}>
            You have no upcoming appointments.
          </div>

          <div style={h2}>Referral status</div>
          <Table
            head={["Specialty", "Referred", "Priority", "Status"]}
            rows={[["Trauma & Orthopaedics", "14/03/2026", "Routine", <b key="s">Awaiting</b>]]}
          />

          <div style={h2}>Past appointments</div>
          <Table
            head={["Date", "Clinic", "Location", "Outcome"]}
            rows={[
              ["22/04/2026", "Outpatients, T&O", "OPD 3, Level 1", "Attended"],
              ["06/05/2026", "X-ray", "Radiology, Level 0", "Attended"],
              ["02/09/2026", "Outpatients, T&O", "OPD 3, Level 1", "Attended"],
            ]}
          />

          <div style={h2}>Letters</div>
          <Table
            head={["Date", "Letter", "Format"]}
            rows={[
              ["04/09/2026", "Clinic letter, Trauma & Orthopaedics", <u key="a" style={{ color: "#1a4fa0" }}>PDF (88 KB)</u>],
              ["16/03/2026", "Acknowledgement of referral", <u key="b" style={{ color: "#1a4fa0" }}>PDF (412 KB)</u>],
            ]}
          />

          <div style={h2}>Contact details we hold</div>
          <Table
            head={["Address", "Telephone", "Email", "Text reminders"]}
            rows={[["Leeds LS** ***", "07*** ***412", "Not held", "Yes"]]}
          />
          <div style={{ fontSize: 10, color: "#777", marginTop: 4 }}>To change your details please contact Medical Records. Changes cannot be made online.</div>

          <div style={{ marginTop: 16, padding: "9px 11px", border: "1px solid #e0cf8a", background: "#fff8dc", fontSize: 10.5, lineHeight: 1.5, color: "#5a4a10" }}>
            <b>Please note:</b> Waiting times cannot be provided through this portal. Information shown may not reflect recent changes. If you have a query about your appointment please contact the Appointments Centre on 0113 496 0721 (Mon to Fri, 9am to 4pm).
          </div>

          <div style={{ marginTop: 14, fontSize: 10, color: "#999", lineHeight: 1.6 }}>
            Data last refreshed: 05/12/2026 02:00
          </div>
        </div>
        <div style={{ marginTop: 18, background: "#ececec", borderTop: "1px solid #ccc", padding: "12px 16px 120px", fontSize: 10, color: "#666", lineHeight: 1.7 }}>
          Accessibility | Privacy notice | Cookies | Terms of use | Contact us
          <br />&copy; 2019 Northgate General Hospital. Portal version 3.8.1
        </div>
      </DesktopPage>
      <SafariBar host="portal.northgategh.co.uk" />
    </Root>
  );
}

/* ─────────────────────────── 4. On hold to the booking line ─────────────────────────── */

function CallButton({ icon, label, on, red }: { icon: ReactNode; label: string; on?: boolean; red?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-[8px]">
      <span
        className="flex items-center justify-center"
        style={{
          width: 78, height: 78, borderRadius: 39,
          background: red ? "#FF3B30" : on ? "rgba(255,255,255,.92)" : "rgba(255,255,255,.16)",
          color: on ? "#1c1c1e" : "#fff", backdropFilter: "blur(20px)",
        }}
      >
        {icon}
      </span>
      <span style={{ fontSize: 13, color: "rgba(255,255,255,.9)" }}>{label}</span>
    </div>
  );
}

function BeforeCall() {
  return (
    <Root bg="#2a2b30" style={{ color: "#fff", background: "radial-gradient(120% 70% at 50% 0%, #4a4c55 0%, #2b2c31 45%, #17171a 100%)" }}>
      <div className="absolute inset-x-0 text-center" style={{ top: SAFE_TOP + 30 }}>
        <div style={{ fontSize: 17, color: "rgba(255,255,255,.62)", fontVariantNumeric: "tabular-nums" }}>23:41</div>
        <div style={{ fontSize: 32, fontWeight: 400, letterSpacing: "-0.01em", marginTop: 4, lineHeight: 1.15, padding: "0 24px" }}>Northgate Appointments</div>
        <div style={{ fontSize: 15, color: "rgba(255,255,255,.55)", marginTop: 6 }}>0113 496 0721</div>
      </div>

      {/* Live Captions panel transcribing the hold message */}
      <div className="absolute" style={{ left: 20, right: 20, top: 270, borderRadius: 18, background: "rgba(0,0,0,.42)", border: "0.5px solid rgba(255,255,255,.14)", padding: "12px 16px 16px", backdropFilter: "blur(30px)" }}>
        <div className="flex items-center justify-between" style={{ fontSize: 13, color: "rgba(255,255,255,.6)", fontWeight: 600 }}>
          <span>Live Captions</span>
          <span style={{ fontWeight: 400 }}>Speaker</span>
        </div>
        <p style={{ fontSize: 19, lineHeight: 1.38, marginTop: 8, color: "rgba(255,255,255,.55)" }}>
          &hellip;all of our advisers are currently busy.
        </p>
        <p style={{ fontSize: 19, lineHeight: 1.38, marginTop: 2, fontWeight: 600 }}>
          You are number 14 in the queue. Your call is important to us. Please continue to hold.
        </p>
      </div>

      <div className="absolute inset-x-0 grid" style={{ bottom: SAFE_BOTTOM + 52, gridTemplateColumns: "repeat(3, 78px)", justifyContent: "center", columnGap: 30, rowGap: 22 }}>
        <CallButton on label="Speaker" icon={<Volume2 size={30} strokeWidth={SW} />} />
        <CallButton label="FaceTime" icon={<Video size={30} strokeWidth={SW} />} />
        <CallButton label="Mute" icon={<MicOff size={30} strokeWidth={SW} />} />
        <CallButton label="Add" icon={<UserPlus size={30} strokeWidth={SW} />} />
        <CallButton red label="End" icon={<Phone size={32} strokeWidth={0} fill="#fff" style={{ transform: "rotate(135deg)" }} />} />
        <CallButton label="Keypad" icon={<Grip size={30} strokeWidth={SW} />} />
      </div>
    </Root>
  );
}

/* ─────────────────────────── 5. Portal registration ─────────────────────────── */

function Field({ label, hint, value, type, req = true }: { label: string; hint?: string; value?: string; type?: "select" | "date"; req?: boolean }) {
  return (
    <div className="flex items-start" style={{ marginBottom: 8 }}>
      <label style={{ width: 150, flex: "none", fontSize: 11.5, paddingTop: 5, textAlign: "right", paddingRight: 10, color: "#333" }}>
        {label}{req && <span style={{ color: "#c00" }}> *</span>}
      </label>
      <div style={{ flex: 1 }}>
        {type === "date" ? (
          <div className="flex gap-[5px]">
            {["DD", "MM", "YYYY"].map((d) => (
              <span key={d} style={{ width: d === "YYYY" ? 56 : 38, height: 24, border: "1px solid #a9a9a9", background: "#fff", fontSize: 11, color: "#aaa", padding: "4px 5px" }}>{d}</span>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-between" style={{ height: 24, border: "1px solid #a9a9a9", background: type === "select" ? "linear-gradient(#fff,#eaeaea)" : "#fff", fontSize: 11, padding: "0 6px", color: value ? "#333" : "#aaa", borderRadius: type === "select" ? 3 : 0 }}>
            <span>{value}</span>
            {type === "select" && <span style={{ fontSize: 8, color: "#555" }}>&#9660;</span>}
          </div>
        )}
        {hint && <div style={{ fontSize: 9.5, color: "#777", marginTop: 3, lineHeight: 1.4 }}>{hint}</div>}
      </div>
    </div>
  );
}

function Captcha() {
  const chars = [
    ["x", -14, 0], ["7", 9, -3], ["K", -6, 4], ["q", 16, -1], ["2", -10, 3], ["P", 7, -2],
  ] as const;
  return (
    <div className="relative flex items-center" style={{ width: 150, height: 46, background: "repeating-linear-gradient(45deg,#e8e4d8 0 3px,#f1eee4 3px 7px)", border: "1px solid #a9a9a9", overflow: "hidden", padding: "0 12px" }}>
      {chars.map(([c, r, y], i) => (
        <span key={i} style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 22, lineHeight: "26px", fontStyle: i % 2 ? "italic" : "normal", color: i % 2 ? "#3b3b6b" : "#5a3a2a", transform: `rotate(${r}deg) translateY(${y}px)`, display: "inline-block", width: 20, textAlign: "center" }}>
          {c}
        </span>
      ))}
      <svg className="absolute inset-0" width="150" height="46" aria-hidden>
        <path d="M0 30 C30 10, 60 40, 90 20 S 140 30, 150 14" stroke="#555" strokeWidth="1.3" fill="none" />
        <path d="M0 14 C40 30, 80 6, 150 34" stroke="#7a6a5a" strokeWidth="0.9" fill="none" />
      </svg>
    </div>
  );
}

function BeforeRegister() {
  const sec: CSSProperties = { fontSize: 12.5, fontWeight: 700, color: PORTAL_INK, borderBottom: "1px solid #ccc", padding: "0 0 4px", margin: "14px 0 10px" };
  return (
    <Root bg="#fff">
      <DesktopPage width={520} bg="#fff">
        <PortalHeader />
        <div style={{ padding: "12px 16px 0" }}>
          <div style={{ fontSize: 19, color: "#222", fontFamily: "Georgia, serif" }}>Create an account</div>
          <p style={{ fontSize: 10.5, color: "#555", lineHeight: 1.5, marginTop: 6 }}>
            To register you will need your hospital number, which can be found at the top of any letter from the hospital. Fields marked <span style={{ color: "#c00" }}>*</span> are mandatory. Registration may take up to 5 working days to be approved.
          </p>

          <div style={sec}>Your details</div>
          <Field label="Hospital number" hint="8 digits, e.g. 12345678" />
          <Field label="NHS number" hint="10 digits, no spaces" />
          <Field label="Date of birth" type="date" />
          <Field label="Postcode" />

          <div style={sec}>Account details</div>
          <Field label="Email address" />
          <Field label="Confirm email" />
          <Field
            label="Create password"
            hint="Must be 10 to 16 characters and contain at least one uppercase letter, one lowercase letter, one number and one special character (!@#$%). Must not contain your name or date of birth."
          />
          <Field label="Confirm password" />
          <Field label="Security question" type="select" value="-- Please select --" />
          <Field label="Answer" />

          <div style={sec}>Verification</div>
          <div className="flex items-start" style={{ marginBottom: 8 }}>
            <div style={{ width: 150, flex: "none" }} />
            <div>
              <div className="flex items-center gap-[8px]">
                <Captcha />
                <span style={{ fontSize: 10, color: "#1a4fa0", textDecoration: "underline", lineHeight: 1.6 }}>Refresh image<br />Audio version</span>
              </div>
              <div style={{ fontSize: 10, color: "#777", marginTop: 5 }}>Type the characters shown above (case sensitive)</div>
            </div>
          </div>
          <Field label="Characters" />

          <div className="flex items-start gap-[6px]" style={{ margin: "12px 0 0 150px", fontSize: 10.5, lineHeight: 1.45 }}>
            <span style={{ width: 13, height: 13, flex: "none", border: "1px solid #888", background: "#fff", marginTop: 1 }} />
            <span>I agree to the <u style={{ color: "#1a4fa0" }}>terms and conditions</u> and have read the <u style={{ color: "#1a4fa0" }}>privacy notice</u>. <span style={{ color: "#c00" }}>*</span></span>
          </div>
          <div className="flex gap-[8px]" style={{ margin: "14px 0 0 150px" }}>
            <span style={{ padding: "5px 18px", fontSize: 12, border: "1px solid #3a1530", background: `linear-gradient(#6b3458, ${PORTAL_INK})`, color: "#fff", borderRadius: 3 }}>Register</span>
            <span style={{ padding: "5px 14px", fontSize: 12, border: "1px solid #a9a9a9", background: "linear-gradient(#fff,#e4e4e4)", borderRadius: 3 }}>Clear form</span>
          </div>
        </div>
      </DesktopPage>
      <SafariBar host="portal.northgategh.co.uk" />
    </Root>
  );
}

export const screens: ScreenDef[] = [
  { id: "before-letter", title: "Today: the referral letter", tone: "dark", bg: "#d9d9de", Component: BeforeLetter },
  { id: "before-sms", title: "Today: the validation text", tone: "dark", bg: "#fff", Component: BeforeSms },
  { id: "before-portal", title: "Today: a generic patient portal", tone: "dark", bg: "#fff", Component: BeforePortal },
  { id: "before-call", title: "Today: calling to rearrange", tone: "light", bg: "#2b2c31", Component: BeforeCall },
  { id: "before-register", title: "Today: portal registration", tone: "dark", bg: "#fff", Component: BeforeRegister },
];
