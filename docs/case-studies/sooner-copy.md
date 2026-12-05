# Sooner: screen microcopy

Source of truth for every word on the Sooner screens. Follow `DESIGN.md` (sentence case, one headline per screen, no exclamation marks except genuine good news) and `sooner-SPEC.md` (people, dates, places).

Voice: plain English, reading age about 9. Warm, calm, specific. Short sentences. Say what happens next and when. Never alarming, never falsely reassuring. Dates always written in full ("Thursday 10 December"), never "10/12". Medical words are always followed by a plain explanation the first time they appear on a screen.

No NHS logo, no NHS blue lozenge, no "NHS" in the product name. "NHS login" appears only as the name of the sign-in method, in plain text.

## Fixed text (use word for word, everywhere)

**Safety netting** (every check-in result, the flagged screen, step 02, help):
> If you have severe pain, swelling, a fever or you can't put weight on your leg, call 111. In an emergency call 999.

**Wait range:**
> Most people at this hospital wait 18 to 30 weeks from here.

**Declining an offer:**
> Saying no won't affect your place on the list.

**Not a medical service** (footer on check-in and help screens, micro type):
> Sooner doesn't give medical advice. Your hospital team reviews what you tell us.

## Fixed facts

- Patient: Margaret, 67, Leeds. Right knee replacement. Referred by her GP on 14 March 2026. On the surgical list since 2 September 2026.
- Consultant: Mr A. Okafor, Trauma and orthopaedics.
- Sites: Northgate General Hospital (2.4 miles), Westfield Treatment Centre (6.2 miles), Leeds.
- Helper: Funmi (daughter), Manchester.
- Availability: weekdays, 24 hours' notice, up to 25 miles, Dennis drives.
- Contact: app notifications + text message, large text, no calls before 9am.
- Offer: Pre-op assessment, Thursday 10 December, 9:20am, Westfield Treatment Centre, 6.2 miles. Reply within 2 hours.
- Check-in: every 2 weeks, 4 questions. Latest: pain walking 8 (was 6). Flagged for nurse review within 2 working days.

Funnel chrome (steps 01 to 11): `FunnelBar step={n} total={11}`, back chevron top left. Primary button **Continue** unless stated. Optional steps have a text button **Skip for now** under the primary.

---

## welcome.tsx

### welcome-splash
- Wordmark: **Sooner**
- Line under wordmark (small, muted): Wait well. Get seen sooner.

### welcome-hero
- Headline: **Waiting for hospital treatment?**
- Sub: See where you are, get offered earlier appointments and tell your hospital team if things change.
- Three short rows (icon + text):
  - See every step of your care
  - Get offered cancelled appointments
  - Check in every two weeks
- Primary: **Get started**
- Footnote (micro, muted): Offered by Northgate General Hospital and Westfield Treatment Centre, Leeds.

### welcome-signin
- Headline: **Sign in to find your referral**
- Sub: Use NHS login. It's the same sign-in many people use for the NHS App.
- Primary: **Continue with NHS login**
- Secondary (text button): I don't have NHS login yet
- Help row: Not sure? **Get help to set it up**. You can also ask someone you trust to help.
- Footnote (micro): We only use your details to find your hospital referral.

Not-verified branch (sheet):
- Headline: **We need to check it's you**
- Body: Your NHS login isn't fully set up yet. It takes about 10 minutes and you'll need photo ID, like a passport or driving licence.
- Primary: **Show me how**
- Secondary: Do this later

### welcome-notify
- Headline: **Can we send you updates?**
- Sub: We'll tell you about earlier appointments, your check-ins and any changes to your care. We won't send adverts.
- Example notification (preview card): "Sooner · An earlier appointment is free on Thursday 10 December. Reply by 11:20am."
- Primary: **Turn on notifications**
- Secondary (text button): Not now. We'll send texts instead.

---

## referral.tsx

### referral-confirm (01 Is this your referral?)
- Headline: **Is this your referral?**
- Sub: We found this at your hospital. Please check it's right.
- Detail card:
  - What for: Right knee replacement
  - Team: Trauma and orthopaedics (bones and joints)
  - Consultant: Mr A. Okafor
  - Referred by: your GP, on 14 March 2026
  - Hospital: Northgate General Hospital, Leeds
- Primary: **Yes, that's right**
- Secondary (text button): Something's wrong
- Footnote (micro): If something's wrong, we'll tell the hospital team. It won't change your place on the list.

### referral-today (02 How are you today?)
- Headline: **How is your knee today?**
- Sub: This is your starting point. We'll ask again every two weeks so the team can see if things change.
- Q1: Pain when resting · slider 0 to 10 · labels: No pain / Worst pain
- Q2: Pain when walking · slider 0 to 10
- Q3: How far can you walk? · options: Less than 10 minutes · 10 to 30 minutes · More than 30 minutes · I can't walk without help
- Q4: How are you sleeping? · options: Well · Some bad nights · Most nights are bad
- Margaret's answers: rest 4, walking 6, 10 to 30 minutes, some bad nights
- Safety netting (fixed text, in a calm info box, not red)
- Primary: **Continue**

### referral-matters (03 What matters most?)
- Headline: **What matters most to you?**
- Sub: Pick one. It helps us offer you the right appointments.
- Options (single select, one line each):
  - **The soonest date** · Any hospital or consultant in your area
  - **A hospital I know** · Only Northgate General Hospital
  - **My consultant** · Only Mr A. Okafor's team
- Selected: The soonest date
- Footnote (micro): Your hospital team still decides the order people are seen in, based on medical need.
- Primary: **Continue**

### referral-short (04 Could you come at short notice?)
- Headline: **Could you come at short notice?**
- Sub: Sometimes people cancel. If you're free, we can offer you their appointment.
- Options:
  - **Yes, offer me earlier appointments**
  - **No, keep my usual appointments**
- Selected: Yes
- Reassurance row (tick icon): You can say no to any offer. Saying no won't affect your place on the list.
- Primary: **Continue**

---

## availability.tsx

### avail-when (05 When could you come?)
- Headline: **When could you come?**
- Sub: Pick the days you're usually free.
- Day chips: Mon · Tue · Wed · Thu · Fri · Sat · Sun (Mon to Fri selected)
- Second question label: How much notice do you need?
- Options: Same day · 24 hours · 2 days · A week (24 hours selected)
- Primary: **Continue**
- Secondary: **Skip for now**

### avail-distance (06 How far can you travel?)
- Headline: **How far can you travel?**
- Sub: We'll only offer appointments at places you can get to.
- Map: home pin, radius circle, site pins
- Slider label: Up to **25 miles**
- Sites within range (list):
  - Northgate General Hospital · 2.4 miles
  - Westfield Treatment Centre · 6.2 miles
- Footnote (micro): Your surgery may happen at either site. Both are run by the same team.
- Primary: **Continue**
- Secondary: **Skip for now**

### avail-travel (07 Getting there)
- Headline: **How will you get there?**
- Sub: This helps us offer times that work for you.
- Options (multi select):
  - Someone drives me · selected
  - I drive myself
  - Bus or train
  - Taxi
  - I need hospital transport
- Detail field (shown when "Someone drives me" is selected): Who drives you? · `Dennis (husband)`
- Toggle: I have a Blue Badge
- Footnote (micro): Hospital transport depends on your medical needs. We'll pass this to the team to check.
- Primary: **Continue**

### avail-needs (08 Anything we should know?)
- Headline: **Anything we should know?**
- Sub: Tell us what would make appointments easier. Choose any that apply.
- Options (multi select):
  - An interpreter
  - British Sign Language (BSL)
  - Large print letters · selected
  - Wheelchair access
  - Hearing loop
  - Somewhere quiet to wait
- Text field label: Anything else? (optional)
- Primary: **Continue**

### avail-helper (09 Someone helping you?)
- Headline: **Does someone help you with this?**
- Sub: A family member or friend can help with your appointments. They use their own NHS login.
- Invite card: Funmi · Daughter · funmi@… (invite sent)
- What they can do (toggles, all on by default except check-ins):
  - See your appointments
  - Reply to earlier appointment offers
  - Fill in check-ins for you
- Consent line: I'm happy for Funmi to see and do these things for me.
- Footnote (micro): You can change this or remove them at any time in Settings.
- Primary: **Send invite**
- Secondary: **Skip for now**

---

## plan.tsx

### plan-contact (10 How should we contact you?)
- Headline: **How should we contact you?**
- Sub: Choose all that work for you. We'll always send important things by letter too.
- Options (multi select):
  - App notifications · selected
  - Text message · selected · 07••• ••• 482
  - Email
  - Letter
- Toggle: Large text in messages · on
- Quiet hours row: No calls or texts before **9am** or after **8pm**
- Primary: **Continue**

### plan-summary (11 Your waiting plan)
- Headline: **Your waiting plan**
- Sub: Here's where you are and what happens next.
- Rows:
  - Where you are: Waiting for surgery since 2 September 2026
  - How long: Most people at this hospital wait 18 to 30 weeks from here.
  - Check-ins: Every 2 weeks. Next one Monday 14 December.
  - Earlier appointments: On. Weekdays, 24 hours' notice, up to 25 miles.
  - Helper: Funmi (invite sent)
- First steps (checklist):
  - Watch the 3 knee exercises from your physio team
  - Move things you use every day to waist height
  - Write down your medicines for your pre-op check
- Primary: **Go to my plan**

### plan-pathway (Home: your pathway tracker)
- Greeting (small): Good morning, Margaret
- Headline: **Waiting for surgery**
- Sub: Right knee replacement · Mr A. Okafor
- Range card: Most people at this hospital wait 18 to 30 weeks from here. **Why a range?**
- Pathway (vertical steps, done / now / next):
  - Referral received · 14 March 2026 · done
  - First appointment · done
  - Tests and scans · done
  - Decision about treatment · done
  - Waiting for surgery · now · since 2 September 2026
  - Pre-op assessment · next · a check-up to make sure you're ready for surgery
  - Surgery
  - Recovery
- Status row: Earlier appointments: on
- Tab bar: My plan · Check in · Getting ready · Settings

### plan-estimate (Estimated wait explained)
- Headline: **Why we show a range**
- Body 1: Hospitals don't see people strictly in the order they joined the list. People who need treatment more urgently are seen first.
- Body 2: So we can't give you an exact place in a queue. Instead we show how long most people at this hospital waited from the same stage, over the last 6 months.
- Range card: 18 to 30 weeks from here
- Sub-heading: Things that might help
  - Say yes to earlier appointments
  - Be open to both hospitals
  - Keep your check-ins up to date, so the team knows if things change
- Footnote (micro): This is an estimate, not a promise. Your hospital will write to you when your date is set.
- Primary: **Got it**

---

## home.tsx

### home-offer (Short-notice slot offer)
- Label (small, accent): Earlier appointment
- Headline: **Can you come on Thursday?**
- Detail card:
  - Pre-op assessment · a check-up to make sure you're ready for surgery
  - Thursday 10 December, 9:20am
  - Westfield Treatment Centre · 6.2 miles
  - Takes about 2 hours
- Timer row: Please reply by 11:20am (1 hr 52 min left)
- Reassurance: Saying no won't affect your place on the list.
- Primary: **Yes, book it**
- Secondary (outline button): **I can't make it**
- Notification version: "An earlier appointment is free on Thursday 10 December. Reply by 11:20am."
- Text message version: "Sooner: Pre-op check Thu 10 Dec 9:20am, Westfield Treatment Centre. Reply Y to book or N to say no by 11:20am. Saying no won't affect your place on the list."

### home-accepted (Booked + prep checklist)
- Headline: **You're booked in**
- Sub: Pre-op assessment, Thursday 10 December at 9:20am, Westfield Treatment Centre.
- Buttons (small, inline): Add to calendar · Directions
- Sub-heading: Before you go
- Checklist:
  - Bring a list of your medicines, or the boxes
  - Wear loose clothes you can roll up past your knee
  - Allow about 2 hours
  - Parking is free with a Blue Badge, by the main entrance
- Line: We've told Funmi. Dennis can drop you at the main entrance.
- Footnote (micro): Need to change it? **Call the booking team** or reply in the app.
- Primary: **Done**

### home-checkin (Fortnightly check-in)
- Label (small): Check-in · about 1 minute
- Headline: **How has your knee been?**
- Sub: Think about the last two weeks.
- Q1: Pain when resting · slider 0 to 10 · Margaret: 5
- Q2: Pain when walking · slider 0 to 10 · Margaret: 8 · hint below (muted): Last time: 6
- Q3: How far can you walk? · Margaret: Less than 10 minutes
- Q4: How are you sleeping? · Margaret: Most nights are bad
- Optional field: Anything else you want the team to know?
- Primary: **Send to my team**

### home-flagged (Check-in result: flagged for review)
- Headline: **A nurse will look at this**
- Sub: Your pain when walking has gone up since last time. We've asked a specialist nurse to look at your answers.
- What happens next (steps):
  - A specialist nurse will review your answers by Wednesday 9 December
  - If they need to talk to you, they'll call after 9am
  - Your place on the list won't go down
- Safety netting box (fixed text, calm, info style not red): If you have severe pain, swelling, a fever or you can't put weight on your leg, call 111. In an emergency call 999.
- Line: For pain relief, your GP or pharmacist can help.
- Footnote (micro): Sooner doesn't give medical advice. Your hospital team reviews what you tell us.
- Primary: **OK**

Unflagged result (for reference, same safety netting):
- Headline: **Thanks, your answers are saved**
- Sub: Your team can see them. Your next check-in is Monday 28 December.
- Safety netting box (fixed text)

### home-prep (Getting ready, prehab)
- Headline: **Getting ready for surgery**
- Sub: Small things now can help your recovery. This plan is from your physio team.
- This week card: Week 3 · 2 of 3 done
- Exercise rows (each with video thumbnail and time):
  - Straight leg raise · 5 min · done
  - Seated knee bend · 5 min · done
  - Sit to stand · 5 min
- Tip row: Stop if an exercise causes sharp pain, and ask your physio or GP.
- Sub-heading: Around the home
  - Move things you use every day to waist height
  - Put a chair by the stairs
- Primary: **Start sit to stand**

---

## clinic.tsx (staff web view, 1280 × 800)

### clinic-backfill (Cancellation backfill board)
- Page title: **Short-notice slots**
- Filter bar: Trauma and orthopaedics · This week · All sites
- Slot card (top, highlighted): **Pre-op assessment** · Thursday 10 December, 9:20am · Westfield Treatment Centre · Cancelled 8 min ago
- Shortlist heading: Ready for this appointment · 6 patients
- Table columns: Patient · Waited · Priority · Notice · Distance · Contact · Status
- Row 1: Margaret H. · 38 weeks · P4 · 24 hours · 6.2 mi · App + text · **Offer sent · reply by 11:20am**
- Further rows (fictional): 41 weeks · P4 · Same day · 11.8 mi · Text only · Not offered
- Row actions: **Send offer** · View details
- Status chips: Not offered · Offer sent · Seen · Accepted · Declined · Expired
- Footnote: Only patients marked clinically ready for this appointment type are shown. Order follows priority, then time waited.

### clinic-review (Clinical review queue)
- Page title: **Check-ins to review**
- Summary chips: 7 to review · 2 due today · 0 overdue
- Table columns: Patient · Flag · Change · Answered by · Due by
- Row 1: Margaret H. · Pain when walking up · 6 → 8 · Patient · Wednesday 9 December
- Detail panel (right):
  - Heading: Margaret H. · Right knee replacement · Mr A. Okafor
  - Change since last check-in: pain when walking 6 → 8, walking under 10 minutes (was 10 to 30), sleep worse
  - Starting point (14 October): rest 4, walking 6
  - Patient note: "Worse since last time, stairs are hard."
  - Actions: **Call patient** · **Ask consultant team to review priority** · **Reviewed, no action needed**
  - Note field: Add a note (required for "no action")
- Footnote: Flags are a prompt for review, not a clinical assessment.

---

## before.tsx (baseline, generic and fictional)

### before-letter
- Header: Northgate General Hospital · Trauma and Orthopaedics
- Ref: Hospital number 4829 1036
- Body: Dear Mrs H., Your GP has referred you to our Trauma and Orthopaedic service. You have been added to our waiting list. We will contact you when an appointment becomes available. Please do not contact the department about your waiting time.
- Sign-off: Patient Access Team

### before-sms
- Sender: NorthgateGH (no logo)
- Message: "Northgate General Hospital: You are on our waiting list for Trauma & Orthopaedics. Reply YES if you still need your appointment or NO if not. If we do not hear from you in 14 days you may be removed from the list."

### before-portal
- Page title: My appointments
- Tab: Upcoming (0) · Past (3)
- Empty state: You have no upcoming appointments.
- Past rows: Outpatients, T&O · 22 April 2026 · Attended / X-ray · 6 May 2026 · Attended / Outpatients, T&O · 2 September 2026 · Attended

### before-call
- Phone call screen: "Booking line" · 23:41
- Hold message caption: "You are number 14 in the queue. Your call is important to us."

### before-register
- Page title: Create an account
- Fields: Hospital number · NHS number · Date of birth · Postcode · Email · Create password · Confirm password · Security question
- Checkbox: I agree to the terms and conditions
- Button: Register
