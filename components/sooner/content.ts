/* Sooner case study copy. Self-initiated concept: no shipped results, no real users,
   no research sessions have happened yet. Anything numeric about outcomes is a target,
   and is labelled as one. Hospitals, consultant and people are fictional. */

export type Meta = {
  name: string;
  year: string;
  tagline: string;
  role: string;
  type: string;
  timeline: string;
  platform: string;
  team: string;
};

export type Target = { value: string; label: string; detail: string };
export type Insight = { title: string; body: string };
export type FunnelStep = { n: string; label: string; isNew: boolean };
export type Funnel = { durationLabel: string; steps: FunnelStep[]; footnote: string };
export type Section = { key: string; title: string; kicker?: string; body: string[] };
export type BeforeAfterPair = {
  key: string;
  title: string;
  beforeId: string;
  afterId: string;
  caption: string;
};
export type Decision = { title: string; body: string };
export type NextTest = { title: string; body: string };
export type StaffSide = { title: string; body: string[] };

export const meta: Meta = {
  name: "Sooner",
  year: "2026",
  tagline: "Wait well. Get seen sooner.",
  role: "Product strategy, service design, UX research planning, interaction design, prototyping",
  type: "Self-initiated concept",
  timeline: "December 2026",
  platform: "iOS app for patients, web view for hospital staff",
  team: "Solo: research, design, prototype",
};

/* Two inline icon tokens: {icon:clock} and {icon:calendar}. */
export const context =
  "Sooner is a concept for people on a hospital waiting list in England {icon:clock}. It shows where you are in your care, offers you cancelled appointments you could actually get to {icon:calendar}, and checks in every two weeks so a nurse hears about it if you get worse. Behind it sits a simple tool for the booking team who fill those slots.";

export const targets: Target[] = [
  {
    value: "60%",
    label: "Target: short-notice slots filled",
    detail:
      "Share of cancelled slots offered through Sooner that are accepted and attended. Measured from the backfill board: slots released, offers sent, accepted, attended. The trust’s own current fill rate becomes the baseline in a pilot.",
  },
  {
    value: "2 days",
    label: "Target: flag to clinical review",
    detail:
      "95% of check-ins flagged as worse are reviewed by a specialist nurse within 2 working days. Measured as the time between the check-in being submitted and the nurse marking it reviewed in the queue.",
  },
  {
    value: "80%",
    label: "Target: validation done in the app",
    detail:
      "Share of patients who confirm in Sooner that they still need treatment, so no validation letter or text is sent. Tracked alongside missed appointments (DNAs) for Sooner users against the trust’s existing rate.",
  },
];

export const problem: string[] = [
  "England’s waiting list for planned hospital care has been over 7 million cases (NHS England, 2026). Behind each one is a person who was referred, had a first appointment, maybe some scans, and then heard very little for months. The main contact they get is a letter with a fixed date, or a text asking them to reply YES if they still need treatment.",
  "On the hospital side, the problem looks different but connects. Appointments are cancelled at short notice all the time, and the slot often goes empty because there is no quick way to find someone who is ready, nearby and free tomorrow morning. Ringing down a list takes hours, and most calls go to voicemail.",
  "Then there is the risk nobody owns. People get worse while they wait. A knee that was a 6 out of 10 becomes an 8, sleep goes, a fall happens. Unless the patient goes back to their GP, the hospital often has no idea. Existing patient portals tend to show a list of appointments and stop there.",
  "So I asked a broader question than “how do we show the wait?”. What would a waiting list look like if the patient, the booking team and the clinical team were all working from the same up-to-date picture?",
];

export const insights: Insight[] = [
  {
    title: "Silence feels like being forgotten",
    body:
      "My working assumption, to test first, is that the hardest part of waiting is less the length and more not knowing. People can put up with a long wait if they know they’re still on the list, roughly how long is left and who to tell if things change.",
  },
  {
    title: "A queue number would be a lie",
    body:
      "Waiting lists aren’t first come, first served. Clinicians prioritise by urgency, so someone referred after you can rightly be treated before you. Any screen that says “you are 4,231st” will move the wrong way at some point and break trust. An honest range, with the reason explained, is better than false precision.",
  },
  {
    title: "Empty slots and waiting people are the same problem",
    body:
      "The patient who would take a Thursday morning slot and the coordinator trying to fill it never meet. The useful thing to know is who is ready, who can come at short notice and how far they can travel. That is information a patient can give once, and keep up to date themselves.",
  },
  {
    title: "Many of the people waiting are older",
    body:
      "Hip and knee replacements, cataracts and many other common waits skew older. Plenty of people in their 60s and 70s use smartphones every day, often with larger text turned on, but some don’t and some rely on a son or daughter. The design had to work at large text sizes, with a helper, and without the app at all.",
  },
];

export const oldFunnel: Funnel = {
  durationLabel: "5 steps · months, mostly waiting",
  steps: [
    { n: "", label: "Referral letter in the post", isNew: false },
    { n: "01", label: "Months of silence", isNew: false },
    { n: "02", label: "Validation text: “Reply YES if you still need…”", isNew: false },
    { n: "03", label: "Appointment letter with a fixed date", isNew: false },
    { n: "04", label: "Phone the booking line to rearrange (hold queue)", isNew: false },
    { n: "05", label: "Appointment", isNew: false },
  ],
  footnote:
    "The baseline I designed against: the paper and phone experience most people on a planned-care waiting list describe, with a generic patient portal on top that lists appointments but asks nothing about you.",
};

export const newFunnel: Funnel = {
  durationLabel: "11 steps · about 4 minutes",
  steps: [
    { n: "", label: "Sign in with NHS login (or get help to verify)", isNew: false },
    { n: "01", label: "Is this your referral?", isNew: false },
    { n: "02", label: "How are you today?", isNew: true },
    { n: "03", label: "What matters most?", isNew: true },
    { n: "04", label: "Could you come at short notice?", isNew: true },
    { n: "05", label: "When could you come?", isNew: true },
    { n: "06", label: "How far can you travel?", isNew: true },
    { n: "07", label: "Getting there", isNew: true },
    { n: "08", label: "Anything we should know?", isNew: false },
    { n: "09", label: "Someone helping you?", isNew: true },
    { n: "10", label: "How should we contact you?", isNew: false },
    { n: "11", label: "Your waiting plan", isNew: true },
  ],
  footnote:
    "Steps 08 and 10 exist today in some form, on paper or on a phone call. Everything marked new is information the hospital needs to fill slots and spot deterioration, asked once by the person who knows it best.",
};

export const testing =
  "None of this has been tested with patients or staff yet, and in health that matters more than usual. The plan I would run next has three parts. First, moderated prototype sessions with 6 to 8 people aged 60 and over who are waiting for planned care, including at least one person who uses the app with a carer, looking at whether they understand the wait range, the short-notice offer and the check-in result. Second, accessibility testing on device with the largest text sizes and VoiceOver turned on, since that is how a lot of the target group really uses their phone. Third, a clinical safety review with a specialist nurse, walking through the check-in thresholds, the flagged result screen and the review queue to find the ways a patient could be harmed or falsely reassured.";

export const sections: Section[] = [
  {
    key: "range",
    title: "No queue numbers",
    kicker: "Showing the wait honestly",
    body: [
      "The first idea most people have for a waiting list app is a position: “you are number 412”. I ruled it out early. Hospitals treat people in order of clinical need first and time waited second, so a position number would sometimes go backwards. For someone in pain, watching a number get worse is far more upsetting than not having one.",
      "Instead the pathway tracker shows the stage you’re at and a range: “Most people at this hospital wait 18 to 30 weeks from here.” The range comes from the trust’s own recent data for that specialty and procedure, and it says so. Tapping it opens a short explanation of why waits vary and what you can do that might help, like being open to short-notice slots or a second site.",
      "The trade-off is that a range feels less satisfying than a number. I think it’s the right call because it stays true, and the screen gives people something to do with their time, not just something to watch.",
    ],
  },
  {
    key: "backfill",
    title: "Turning cancellations into someone’s sooner",
    kicker: "A two-sided system",
    body: [
      "Steps 04 to 07 ask four plain questions: could you come at short notice, on which days, with how much warning, and how far could you travel. Margaret says yes, weekdays, 24 hours’ notice, up to 25 miles, and her husband Dennis drives. That is everything the booking team needs to offer her a slot, and she only has to say it once.",
      "When a slot is cancelled, the booking coordinator sees it on the backfill board with a shortlist of patients who are clinically ready for that type of appointment, available on that day and within travel distance. She sends an offer with one click. The patient gets a push and a text: what it is, where, when, how far, and a clear time to reply by. One tap to accept, one tap to say no.",
      "Saying no costs nothing. The offer screen says it plainly: “Saying no won’t affect your place on the list.” Without that line, people would accept slots they can’t really make and then not turn up, which is worse than an empty slot.",
    ],
  },
  {
    key: "checkin",
    title: "Checking in without crying wolf",
    kicker: "Spotting deterioration safely",
    body: [
      "Every two weeks Sooner asks four questions: pain at rest, pain when walking, how far you can walk, and how you’re sleeping. It takes under a minute. Answers are compared with your last check-in and with your starting point from step 02.",
      "If answers cross a threshold, for example pain when walking goes up by 2 points or more, or walking distance drops a band, the check-in is flagged for a specialist nurse to review within 2 working days. Margaret’s pain when walking went from 6 to 8, so hers was flagged. The thresholds are a starting point to agree with the clinical team, not something I would set alone.",
      "The result screen tells her exactly what happens next and when, and always shows the same safety netting: if you have severe pain, swelling, a fever or you can’t put weight on your leg, call 111, and in an emergency call 999. The app never says “you’re fine”. It also doesn’t raise an alarm for every small change. Too many flags and nurses stop trusting the queue; too few and someone is missed. The review queue lets nurses mark a flag as not needing action, so the team can tune thresholds over time.",
    ],
  },
  {
    key: "access",
    title: "Designed for 67, not 27",
    kicker: "Accessibility and digital exclusion",
    body: [
      "Body text is 17pt and every screen was checked at larger text sizes, because Margaret, like many people her age, has larger text turned on. Tap targets are at least 44pt, buttons are full width, and nothing relies on colour alone. Every screen works with VoiceOver, with labels written to be read aloud, not just seen.",
      "The copy aims for a reading age of about 9, in line with NHS content guidance. “Pre-op assessment” is always followed by a plain line: a check-up to make sure you’re ready for surgery. Dates are written in full, like Thursday 10 December, never as 10/12.",
      "And the app is not the only way in. Anyone who doesn’t use it still gets letters and texts, and the backfill board can offer short-notice slots by text message too. A digital service that only helps people who are already comfortable online would quietly make the wait longer for everyone else.",
    ],
  },
  {
    key: "helper",
    title: "Someone helping",
    kicker: "Proxy access and consent",
    body: [
      "Margaret’s daughter Funmi lives in Manchester and helps with appointments. Step 09 lets Margaret invite her as a helper. Margaret chooses what Funmi can do: see appointments, reply to short-notice offers, complete check-ins on her behalf. Funmi signs in with her own NHS login, never Margaret’s.",
      "Consent is explicit and easy to undo. Margaret can see who has access at any time and remove it in two taps. Check-ins done by a helper are marked as such, so the nurse knows who answered. This mirrors how a lot of care actually works in families, rather than pretending everyone manages alone.",
    ],
  },
  {
    key: "prehab",
    title: "Waiting well",
    kicker: "Prehabilitation",
    body: [
      "NHS guidance already asks hospitals to help people get fitter while they wait for surgery, but how that reaches patients varies a lot from place to place. The Getting ready tab turns the trust’s own physio advice into a short weekly plan: a few gentle exercises with a video, tips on sleep and pain relief to discuss with your GP or pharmacist, and practical jobs like moving things to waist height at home.",
      "Sooner doesn’t write the exercises. They come from the trust’s physiotherapy team, and every exercise says to stop and seek advice if it causes sharp pain. The aim is to make the wait feel like part of the treatment, not dead time.",
    ],
  },
];

export const beforeAfter: BeforeAfterPair[] = [
  {
    key: "pathway",
    title: "From a letter to a pathway you can see",
    beforeId: "before-letter",
    afterId: "plan-pathway",
    caption:
      "The referral letter says you’ve been referred and you’ll hear more. The pathway tracker shows every stage, where you are now, and an honest range for what’s left.",
  },
  {
    key: "shortnotice",
    title: "From “Reply YES” to a real question",
    beforeId: "before-sms",
    afterId: "referral-short",
    caption:
      "The validation text only asks if you still need treatment. The new step asks something more useful: could you come at short notice? It turns a list-cleaning exercise into a way to be seen sooner.",
  },
  {
    key: "plan",
    title: "From a list of dates to a waiting plan",
    beforeId: "before-portal",
    afterId: "plan-summary",
    caption:
      "A generic portal lists appointments and nothing else. The waiting plan sums up where you are, the estimated range, when your next check-in is, whether you’re open to short-notice slots and what to do first.",
  },
  {
    key: "offer",
    title: "From a hold queue to one tap",
    beforeId: "before-call",
    afterId: "home-offer",
    caption:
      "Rearranging used to mean phoning a booking line and waiting on hold. Now the hospital comes to you with a slot that fits what you said, and you accept or decline in one tap.",
  },
  {
    key: "signin",
    title: "From a long form to one sign-in",
    beforeId: "before-register",
    afterId: "welcome-signin",
    caption:
      "Generic portals ask you to register with your hospital number, date of birth and a new password. Sooner uses NHS login, which many people already have from the NHS App, and pulls in the referral for you to check.",
  },
];

export const decisions: Decision[] = [
  {
    title: "A range, not a position",
    body:
      "An honest estimate that won’t go backwards, at the cost of feeling less precise. A number would be more satisfying and sometimes wrong, and in a waiting list being wrong in public is worse than being vague.",
  },
  {
    title: "A longer onboarding, because the hospital needs the answers",
    body:
      "Eleven steps and about four minutes, against a sign-up that could be two. Every new step feeds the backfill board or the check-in baseline. The cost is drop-off, so availability and travel are skippable and can be filled in later from the home screen.",
  },
  {
    title: "Saying no is free",
    body:
      "Declining a short-notice offer never affects your place, and the app says so. This means more offers will be turned down, but the ones accepted are far more likely to be attended, which is the number that matters.",
  },
  {
    title: "Flag less, review faster",
    body:
      "Thresholds are set to catch meaningful change, not every wobble, and every flag has a 2 working day review promise. A more sensitive check-in might catch slightly more, but it would flood the nurse queue and the promise would break.",
  },
  {
    title: "Letters and texts stay",
    body:
      "Sooner adds a channel; it doesn’t replace one. Keeping paper and SMS running costs the trust more than a digital-only service, but a waiting list app that only works for confident smartphone users would widen the gap it’s meant to close.",
  },
];

export const measure: string[] = [
  "Onboarding drop-off by step, especially steps 04 to 07. If short-notice questions lose people, they move out of onboarding and into a prompt on the home screen.",
  "Short-notice slot fill and attendance: slots released, offers sent, accepted, attended, and time from cancellation to acceptance.",
  "Time from a flagged check-in to nurse review, and the share of flags nurses mark as needing action. Too low a share means the thresholds are crying wolf.",
  "Check-in completion over time. If people stop answering after the third or fourth, the rhythm or the questions are wrong.",
  "Validation letters and texts avoided, and missed appointments for Sooner users compared with the rest of the list, split by age band to check older patients aren’t being left out.",
  "Helper use: how many patients add a helper, and how often helpers complete check-ins or accept offers.",
];

export const next: NextTest[] = [
  {
    title: "Do people understand the range?",
    body:
      "Test the estimate screen with older patients to see if “18 to 30 weeks from here” reads as a promise. If it does, try showing it as a date range instead and compare.",
  },
  {
    title: "Thresholds with real clinical input",
    body:
      "Run the check-in thresholds past an orthopaedic specialist nurse and a clinical safety officer, then replay anonymised example answers to see how many flags a week a real clinic would get.",
  },
  {
    title: "A day with the booking team",
    body:
      "Shadow a waiting list coordinator to see how cancellations really arrive and how long backfilling takes today. The board is built on assumptions that need checking against a real working day.",
  },
];

export const clinicalSafety: string[] = [
  "Software like this would sit under the NHS clinical risk management standards: DCB0129 for whoever builds it and DCB0160 for the trust that deploys it. Both expect a named clinical safety officer, a hazard log and a safety case. As a concept I haven’t done that work, but I designed with it in mind and listed the hazards I would log first.",
  "Main hazards: a patient gets worse and the check-in doesn’t catch it; a flag isn’t reviewed in time; a patient is falsely reassured by the app; a helper answers for someone without their real consent; a short-notice offer goes to someone who isn’t clinically ready.",
  "Safety netting is the same everywhere it appears, word for word: “If you have severe pain, swelling, a fever or you can’t put weight on your leg, call 111. In an emergency call 999.” It is on every check-in result, flagged or not, and in the help section.",
  "Sooner never diagnoses, never gives a clinical opinion, and never replaces the hospital’s own triage or prioritisation. It collects information and puts it in front of a clinician. It doesn’t decide anything clinical on its own.",
  "The app never tells someone they are fine or that they don’t need to seek help. A check-in that isn’t flagged says “Thanks, your answers have been saved”, not “All good”.",
  "Short-notice offers only go to patients the clinical team has already marked as ready for that type of appointment. The backfill board filters by availability and distance; it doesn’t make clinical decisions.",
];

export const staffSide: StaffSide = {
  title: "The other side of the screen",
  body: [
    "Sooner only works if the hospital side is quick to use. Priya, a waiting list coordinator for trauma and orthopaedics, gets a web view built around one job: fill a cancelled slot before it goes to waste. When a slot opens, the backfill board shows it at the top with a shortlist of patients who are ready for that appointment type, free that day, and within their stated travel distance. Each row shows how long they’ve waited and their clinical priority, so the shortlist respects the same order the hospital already uses.",
    "She selects a patient and sends the offer. The board shows its status live: sent, seen, accepted or declined, with a countdown to the reply deadline. If the first person declines, the next one is one click away. Patients without the app get the same offer as a text. Every action is logged, so the team can see how slots were filled and spot if some groups never get offers.",
    "The second view is the clinical review queue for the specialist nurse. Flagged check-ins are listed oldest first with time remaining against the 2 working day target. Each one shows what changed since last time, the patient’s baseline, and whether a helper answered. The nurse can call the patient, ask the consultant team to review priority, or mark it as reviewed with no action and a short note. That last option matters: it is how the team learns which thresholds are too sensitive.",
  ],
};
