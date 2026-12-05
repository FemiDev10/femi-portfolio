# Sooner: UI references (Mobbin, iOS + web)

Research for the screens in `docs/case-studies/sooner-SPEC.md`. All links go to Mobbin. 15 searches run on 2026-12-05 (13 iOS, 2 web). No usage-limit errors. Mobbin showed a "high AI usage this month" notice (unlimited during beta), reproduced at the bottom.

**Coverage note.** Mobbin has **no NHS App, MyChart, One Medical, Livi, Babylon, Ada, Patient Access or Doctolib** entries. A search for "NHS App home screen" came back empty. The closest healthcare apps it does have are Zocdoc, CVS Health, GoodRx, Alan (a French health insurer with a physio programme), Headspace (therapy booking), Warby Parker (eye exams), Visible (symptom pacing), Flo, Clue, Apple Health and Wysa. Where there's no healthcare example, the patterns come from delivery tracking, scheduling and ops tools. For NHS-specific conventions, use the NHS digital service manual (see `sooner-facts.md`), not Mobbin.

Margaret uses larger text, so every takeaway below assumes Dynamic Type at roughly +2 steps. Body text is 17–19 pt in practice. Leave vertical room and don't rely on single-line rows.

Key flows to open first:
- [Zocdoc, Onboarding (14 screens)](https://mobbin.com/flows/a39e9def-e888-4663-a597-f2abc49c5d29?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Splash, sign-up, phone PIN, legal name/DOB with "?" explainers, and HIPAA consent checkboxes. It is the best real example of our "before" registration form.
- [Zocdoc, Onboarding (18 screens, older version)](https://mobbin.com/flows/dba4d8d7-d818-4dec-b88c-e61a9bb13fc0?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). It includes "Not now, I'll do this later" on phone verification, and a home screen that asks for your insurance before anything else.

---

## `screens/welcome.tsx`: Splash · Welcome · Sign in with NHS login · Notifications primer

**References**
- [GoodRx, welcome](https://mobbin.com/screens/cd9691fc-130f-4c01-b04d-b23042efa008?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Photo of a real person in the top half, a one-line value prop, then a filled "Create your free account" button, an outlined "Sign in" button and a text link for "I'm a healthcare professional".
- [Alma, sign-in sheet](https://mobbin.com/screens/a1e5f602-5bf0-478c-a1e8-82bc551f50c4?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A serif headline over imagery, with a bottom sheet holding one dominant sign-in button and "Use email instead" below it.
- [GoodRx, Logging in flow ("Let's confirm it's you")](https://mobbin.com/flows/1be86693-f489-4ef7-9e1c-03d8701610ed?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Six OTP boxes, "Change email", "Send another code", "Need help?".
- [Vrbo, notifications primer](https://mobbin.com/screens/b408f5e5-39d3-44b5-a68e-236b3aa327f3?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [Uber Eats primer](https://mobbin.com/screens/04fe808f-981f-48f6-a48d-ca6a74e0b941?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Vrbo shows a real-looking notification ("You're checking in tomorrow") on a phone outline. Uber Eats leads with a benefit headline ("Always know the status of your order") and is honest that promotions are bundled in.

**Takeaways**
1. **Welcome = one route in.** Sooner has a single sign-in method, NHS login, so don't copy GoodRx's three equal-weight options. Use one 56 pt primary button, "Continue with NHS login", in plain text with no NHS logo or blue lozenge (spec rule). Add one muted line under it: "NHS login is the secure way to prove who you are for health services." Add a text link: "What is NHS login?"
2. **Put the promise on the welcome screen, not on a carousel.** Use the tagline as the headline ("Wait well. Get seen sooner.") plus three short proof lines: "See where you are in your care", "Get offered earlier slots", "Tell us if things get worse". No onboarding carousel. Margaret should be one tap from starting.
3. **Treat "not verified" as a first-class state.** The GoodRx confirm screen offers "Need help?" and a resend option on every step. Our `welcome-signin` "help to verify" branch should name the real requirement (photo ID plus a face scan or video for high-level verification, see facts) and give a fallback: "No photo ID? You can still use Sooner with your hospital letter; some features unlock after you verify."
4. **The notifications primer shows the exact notification she'll get.** Steal Vrbo's mock notification: "Sooner · An earlier pre-op slot is free on Thursday. Reply within 2 hours." The headline is the benefit ("Hear about earlier slots first"). Say plainly what you **won't** send: "No marketing. Ever." Unlike Uber Eats, don't bundle promos. "Not now" is a real text button and the screen still works without permission (SMS fallback is set at step 10).
5. **Splash: wordmark on a flat accent field, nothing else.** No mascot. Alan's fuzzy 3D bear and Wysa's orbit animation read as wellness, not as a hospital service you'd trust with clinical information.

---

## `screens/referral.tsx`: 01 Is this your referral · 02 How are you today · 03 What matters most · 04 Short notice?

**References**
- [Zocdoc, Create account (legal name, DOB, "?" explainers)](https://mobbin.com/screens/8dff0d14-5b94-439e-b188-7bd7083b1ec3?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), with its [legal-name explainer sheet](https://mobbin.com/flows/7111ec59-45dc-40c7-b7ce-87df002d8431?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Small "?" icons open a bottom sheet that says *why* the data is needed.
- [Alan, "How would you rate your pain over the past few days?"](https://mobbin.com/screens/380e68f1-c49c-4c6f-b35f-959b73d2862c?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). One question per screen, an arc dial, and a card that turns the number into words ("Worrying: My pain is quite strong; I think about it all the time…").
- [Visible, symptom severity grid](https://mobbin.com/screens/f3ae98a2-0de0-402b-9021-c67d4df2641d?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A 0–3 grid with None/Mild/Moderate/Severe column labels and a "Use previous answers" toggle.
- [Lloyds, "Do you need any accessibility support?"](https://mobbin.com/screens/d690f1dd-b9ed-404d-9826-d6bce8892873?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A single yes/no question with two full-width answers. It's a good model for a binary step like 04.

**Takeaways**
1. **01 Is this your referral: a read-only summary card, not a form.** The data comes from the hospital, so show it as a card with Specialty, Consultant (Mr A. Okafor), Hospital (Northgate General), Referred by your GP, 14 March 2026, and Stage: waiting for surgery. Primary button: "Yes, that's me". Secondary text link: "Something's wrong". Borrow Zocdoc's "?" explainer only for terms like "Trauma & orthopaedics" ("Bones, joints and muscles").
2. **02 How are you today: copy Alan's number-plus-words pattern, not the dial.** The arc dial is hard to use with a tremor or large text. Use an 11-step 0–10 row of 44 pt targets (two rows of 6 and 5 at large text), with a live caption card under it that describes the chosen number in plain words ("7: It's hard to think about anything else"). The number, the words and the selected outline all show state, so it's never colour alone.
3. **Don't use Visible's colour-coded severity grid.** Yellow/orange fills carry the meaning, and six questions on one screen breaks "one idea per screen". Its **"Use previous answers"** toggle is worth stealing for the fortnightly check-in, though, not for onboarding.
4. **03 What matters most: three stacked option cards with a one-line consequence each.** "Soonest date: we'll offer slots at any hospital you can reach", "A specific hospital: you may wait longer", "A specific consultant: you may wait longer". Stating the trade-off honestly is the design idea worth showing in the case study.
5. **04 Short notice: Lloyds-style binary, but explain the deal first.** Use a headline plus 2 lines ("When someone cancels, we offer the slot to people who can come quickly. You can say no to any offer and keep your place."), then two full-width answer cards. The phrase "keep your place" carries the screen; it removes the fear that declining costs you.

---

## `screens/availability.tsx`: 05 When · 06 How far · 07 Getting there · 08 Access needs · 09 Someone helping

**References**
- [Linktree, weekly availability](https://mobbin.com/screens/91af494f-9f59-436f-9cd1-a2377c08537c?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Round day toggles (S M T W T F S), a time range, and "+ Add more availability", under a "Step 2 of 4" progress bar.
- [Too Good To Go, choose a distance](https://mobbin.com/screens/ab7bd402-ae53-47ff-a5e7-26088ec3ac4e?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Map with a tinted radius circle, cluster counts inside it, a slider with "6 mi", and "Use my current location". The closest match to `avail-distance`.
- [Citizen, notification distance](https://mobbin.com/screens/6c64df2d-b095-4865-a522-062d7960340b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Radius label sits *inside* the map ("Up to 0.8km away") above a slider.
- [Zomato, accessibility settings](https://mobbin.com/screens/4ea81977-addf-4667-a54b-5ed4e6fbb33f?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Grouped cards (Hearing, Vision, Mobility), each with a short explainer and first-person options ("I'm hard of hearing").
- [Apple Health, Sharing](https://mobbin.com/screens/290f7ae3-8d10-4e07-94a5-69ea92384e15?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [Alan, Invite to share account](https://mobbin.com/screens/f6fae56b-5356-452d-b878-8852f597dae7?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Apple uses three icon-led promises ("You're in Control / Dashboard and Notifications / Private and Secure"). Alan quietly says "By default, Sam will have access to all the data". That's the anti-pattern.

**Takeaways**
1. **05 When: weekday chips plus a notice-period choice, not a time picker.** Linktree's round S–S toggles are too small for Margaret at 32 pt. Use full-width rows "Mon … Fri" with checkboxes, 56 pt tall, then a single-select "How much notice do you need?": 24 hours / 48 hours / A week. Her answer reads back in the button: "I can come weekdays with 24 hours' notice".
2. **06 How far: steal Too Good To Go's map + radius + slider, but replace cluster counts with named sites.** Show both fictional sites as labelled pins with miles ("Westfield Treatment Centre, 6.2 mi", "Northgate General, 3.1 mi"), and put Citizen's in-map label "Up to 25 miles" on the circle. Under the map, list "2 hospitals within 25 miles" so the information isn't only on the map (accessibility: the map alone isn't enough).
3. **07 Getting there: practical, not a form.** Three short questions on one screen are acceptable here because they're one idea, transport: "How will you get there?" (Someone drives me / Public transport / I'll need hospital transport), Blue Badge yes/no, and a reassurance line that patient transport eligibility is checked separately. Pre-fill "Dennis drives me" as the example.
4. **08 Access needs: Zomato's first-person phrasing, Lloyds' permission to say no.** Group options as "Communication: Interpreter (language), BSL interpreter, Large print, Hearing loop" and "Getting around: Wheelchair access, Help from the entrance". First option: "Nothing extra needed", with the button reading "I don't need anything extra" until a chip is picked (Julienne pattern, as in Ọjà). Copy tone: "Tell us once and we'll pass it on to every appointment."
5. **09 Someone helping: Apple Health's three promises, then explicit choices.** Headline "Want someone to help you manage this?", then three icon rows: "You choose what they see", "They can accept slots for you, only if you allow it", "You can remove them at any time". Then toggles for scope: See appointments / Get offers / Accept offers for me / See check-in answers (off by default). Never Alan's "all data by default". Funmi's invite goes by SMS link, and her access only starts when Margaret confirms.

---

## `screens/plan.tsx`: 10 Contact · 11 Your waiting plan · Home: pathway tracker · Estimated wait explained

**References**
- [Zomato, notification preferences](https://mobbin.com/screens/9105f082-7d4a-4d5b-a765-400df447d107?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Grouped by *what it's about* (Orders, Promos), with channel toggles (Push, WhatsApp) inside each group.
- [Asana, Do not disturb](https://mobbin.com/screens/6becc4af-9dd6-408f-8102-01edc32630ea?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [Waking Up, delivery window](https://mobbin.com/screens/12fde596-ff94-4d09-a3a5-620e00f570b9?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). From/To rows with a plain-English footnote ("Asana won't send push notifications during scheduled times").
- [CVS Health, order details tracker](https://mobbin.com/screens/6ade5a53-e2a8-423e-b5d9-c135e5bf010c?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A vertical stepper with done (check), current (filled), future (hollow) states and an "Estimated delivery: Apr 30" headline.
- [Bolt Food, order timeline](https://mobbin.com/screens/9509b853-f44c-425e-81c0-c6e96efffe2c?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [talabat, "Here's how your order is going"](https://mobbin.com/screens/06aced2d-ab5a-4169-b943-823630279351?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Bolt writes each step as a full sentence with a timestamp. talabat greys out future steps and leaves them visible.

**Takeaways**
1. **10 Contact: group by message type, not by channel (Zomato).** Use three groups: "Slot offers" (Push + SMS, because speed matters), "Updates about your wait" (Push, Letter), "Check-in reminders" (Push). Then one quiet-hours row "No calls or messages before 9am" with an Asana-style footnote. Add a row "Letters by post: Yes, large print", because the NHS minimum standards say letters must stay available (see facts).
2. **Home pathway tracker: CVS's three-state stepper with Bolt's sentence copy.** Show all 7 stages vertically. Done stages get a check icon and a date ("Decision about treatment: 2 Sept 2026"). The current stage gets a filled marker and a sentence ("You're on the surgical list. Next: pre-op assessment."). Future stages are hollow but full-contrast text, not 30% grey like talabat, which fails 4.5:1. State is shown by icon *and* label, never colour alone.
3. **The headline is a range, not a date.** CVS's "Estimated delivery: Apr 30" is the anti-pattern for us. Use "Most people at this hospital wait 18 to 30 weeks from here", with a "How we work this out" link to `plan-estimate`. Never show a queue position.
4. **Estimated wait explained: three short sections, no chart.** "Why it's a range" (people are seen by clinical need, not just order of joining), "What could make it sooner" (saying yes to short-notice slots, travelling further), "What to do if you get worse" (check-in + 111). Plain-English, NHS service-manual style.
5. **11 Your waiting plan: a summary that reads back every choice, each with "Change".** This is the onboarding payoff screen. Show 5 rows (Where you are · Estimate · Check-ins every 2 weeks · Short-notice: on, weekdays, 24h, 25 mi · First prep step), and use the primary button "Start my plan".

---

## `screens/home.tsx`: Slot offer · Booked + prep · Fortnightly check-in · Flagged with safety netting · Getting ready (prehab)

**References**
- [CVS Health, select a visit time](https://mobbin.com/screens/6ffbe483-99bf-4f36-b97b-8b7c00a1ce90?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). The selected slot shows "In-person" under the time, and the button repeats the choice ("Book 9:10 AM").
- [Warby Parker, booked](https://mobbin.com/screens/49e69531-025b-4dee-b457-397896728321?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [Zocdoc, Appointment booked](https://mobbin.com/screens/163db635-5f53-47b0-aa35-def409b9ee40?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Warby's headline is the plain sentence "See you Wednesday at 9:45 a.m. at Burlingame Ave." with "Start digital intake form" as the next action. Zocdoc upsells more bookings immediately.
- [Fresha, confirmed appointment](https://mobbin.com/screens/8b05efdb-3ca3-435f-b8d1-3de83f69f1b0?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A "Confirmed" chip, a big date, and an action list (Add to calendar, Get directions, Send message, Venue details).
- [Alan, "Is it an emergency? Call 15"](https://mobbin.com/screens/87ba4bf6-b2da-491f-9d96-425b589cd8c0?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [Bloom, Get help](https://mobbin.com/screens/2cf0f6a8-c1fb-4919-8ab3-e53826be7387?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Alan pins a persistent one-line emergency footer under its menu. Bloom uses a full-screen sheet with two large call buttons.
- [Alan, back-pain programme](https://mobbin.com/screens/43a92b23-3c02-47a6-85cf-5aa4b641af02?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [pliability, week view](https://mobbin.com/screens/b4608c7d-1d6e-4e13-916e-a3ba62c3ce92?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Alan has "Day 2/14" dots, photo thumbnails, and "Stretching · 2 min · Moderate". pliability has Week 1–4 tabs and "Completed 0 of 2".

**Takeaways**
1. **Slot offer: calm urgency, not a sales countdown.** Every countdown on Mobbin is a discount paywall: [Pillow](https://mobbin.com/screens/06cd6479-d9bb-47eb-8a0e-5440c79b7286?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [QUITTR](https://mobbin.com/screens/09ef2499-dfce-4ec1-8d23-8841b966f54d?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) ("You will never see this again", ticking 4:59) and [BitePal](https://mobbin.com/screens/6a2d89ef-cd39-44c1-87d8-19f7a2b8631d?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Do the opposite. Write the deadline as a clock time ("Reply by 11:40am"), not a ticking seconds timer, and use no red. The card shows what (Pre-op assessment), when (Thu 10 Dec, 9:20am), where (Westfield Treatment Centre, 6.2 mi) and how long (about 1 hour). Use two equal-width buttons, "Accept" and "Can't make it", plus a reassurance line: "Saying no won't affect your place."
2. **Make the button repeat the commitment (CVS):** "Accept Thursday 9:20am". There's no second confirm dialog, but the next screen gives a 2-minute "Undo" option, since a mis-tap shouldn't cost a slot.
3. **Booked: Warby Parker's sentence headline plus Fresha's action list, and no Zocdoc upsell.** Headline "See you Thursday at 9:20am at Westfield." Actions: Add to calendar · Directions · Tell Dennis (share). Below that is the prep checklist (bring your medicines list, wear loose trousers, allow 1 hour) as tickable rows. Funmi, if allowed, gets a notification automatically.
4. **Check-in: one question per screen, prefilled from last time.** Use the 0–10 row from step 02. Show last time's answer as a ghost marker on the scale ("Last time: 6"), which is a gentler take on Visible's "Use previous answers". 4 questions, with a progress line at the top. Walking distance uses concrete anchors ("To the end of the garden / To the corner shop / Further than a mile").
5. **Flagged: say what happens, by when, and what to do meanwhile.** Headline "We've asked a specialist nurse to look at this", with "They'll review it within 2 working days and contact you if anything changes." Then a safety-netting block that is **always visible, never collapsed**, styled as a bordered panel with an icon plus text (not just red). The spec copy goes in, with two Bloom-style full-width call buttons, "Call 111" and "Call 999" (`tel:` links). Alan's one-line footer ("Is it an emergency? Call 15") is the right model for a persistent home-screen footer.
6. **Getting ready: Alan's programme card plus pliability's honest progress.** "Week 2 of 6 · 3 of 5 done this week". Each exercise row has a real photo, name, "2 min · Seated" and a lucide icon. Use NHS-style exercise names (Sit to stand, Straight leg raise, Heel slides), and put the safety line "Stop if pain gets sharply worse" on the screen. Skip Alan's gamified "100" coin counter.

---

## `screens/clinic.tsx` (web, 1280×800): Cancellation backfill board · Clinical review queue

**References**
- [7shifts, Open Shifts panel](https://mobbin.com/screens/1eee4a29-23bc-433f-bdd4-63da2fbb27c6?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A week grid with "Open shifts" as a pinned row and a right drawer for "Offer to everyone at all locations". Header has warning chips ("2 Conflicts", "2 Overtime").
- [Deputy, schedule with Offer/Swap shift](https://mobbin.com/screens/42d9229d-2df6-4245-a3c1-0802e8c89350?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A popover on a shift with "Can't work → Offer shift / Swap shift", plus a status legend along the bottom (empty, published, require confirmation, open shifts).
- [Zendesk, tickets requiring your attention](https://mobbin.com/screens/f2e7d89f-72b1-4da1-8820-fd9bd4df3350?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A table grouped by "Priority: Urgent / Normal", with counts in the header ("Open tickets 25 you / 27 groups") and an updates feed on the left.
- [incident.io, Alerts](https://mobbin.com/screens/17cf085a-f013-4461-832f-b1c914b0d153?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A sparse table with a status dot + word ("Firing") and a priority chip + word ("Urgent"), and an "Escalate to someone" primary action top-right.

**Takeaways**
1. **Backfill board = 7shifts' "open shift" pinned row turned into a column.** Left column: "Freed slots today/tomorrow", each card showing clinic, time, type and a countdown to the slot. Centre: ranked "Who could take it" for the selected slot. Each candidate shows clinical priority, weeks waited, distance, notice OK, and "pre-op ready". Right drawer (7shifts pattern): "Offer to top 3 by SMS + push", with a per-offer status of Sent → Seen → Accepted / Declined / No reply.
2. **Use Deputy's status legend.** Slot states sit in a bottom legend and on each card as dot + word: Open, Offered, Filled, Expired. Header counters à la 7shifts: "6 slots freed · 4 filled · 2 open" for today. These are the case study's operational proof points; label them as targets, not results.
3. **Show why a patient is ranked where they are.** The case study's main argument is that the queue isn't first-come-first-served. Each candidate row gets a "Why this order" tooltip: clinical priority category first, then time waited, then fit (distance, notice). Priya can override with a reason. The override is logged, never silent.
4. **Review queue = Zendesk grouped table + incident.io restraint.** Group by "Needs review today" / "Within 2 working days". Columns: patient, pathway, what changed ("Pain walking 6 → 8"), flagged when, SLA remaining, assignee. Use status dot + word, never colour only. Row click opens a side panel with the trend (last 4 check-ins) and three actions: "No change needed" / "Call patient" / "Bring forward (clinical priority review)".
5. **Avoid ClickUp-style dashboards full of pie charts.** Priya needs a worklist, not analytics. Keep one row of counters and the rest as actionable lists.

---

## `screens/before.tsx`: Referral letter · Validation text · Generic portal list · Call-to-rearrange · Generic portal registration

**References**
- [Zocdoc, Create account with consent checkboxes](https://mobbin.com/screens/8dff0d14-5b94-439e-b188-7bd7083b1ec3?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) (part of the [Onboarding flow](https://mobbin.com/flows/a39e9def-e888-4663-a597-f2abc49c5d29?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)). Legal name, MM/DD/YYYY split fields, a binary sex toggle, and two dense legal checkboxes (Terms; HIPAA Authorization in a 7-line paragraph).
- [Zocdoc, Verify phone (older)](https://mobbin.com/flows/dba4d8d7-d818-4dec-b88c-e61a9bb13fc0?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). "Text me with PIN / Call me with PIN" with the keyboard up.
- [Walmart, Select an appointment](https://mobbin.com/screens/1234f2cf-5a33-442d-a6da-dea2bbf9d7f2?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Days greyed out as "Full", radio list of hour ranges, "Step 3 of 4". Good raw material for a "generic portal" look.
- [Shopee, delivery timeline](https://mobbin.com/screens/5bd9141f-8c16-4f6b-b743-5ca9b64fe0ce?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Small grey text and a reverse-chronological log. It shows how a status page becomes unreadable.

**Takeaways**
1. **`before-register` should feel like Zocdoc's create-account screen, but more so.** Use split DOB fields, a "NHS number (optional)" field with no explanation, two consent checkboxes in a paragraph of legalese, and a disabled Continue. Don't caricature it; the point is that it's *ordinary*.
2. **`before-portal`: a dense appointment list in the Walmart/Shopee style.** Grey status text, codes instead of words ("RTT clock: Active · Priority P3"), and no "what happens next". One row should say "Awaiting booking" with no date. That single row is the "months of silence" in UI form.
3. **`before-sms`: real iOS Messages UI with a sender short code and a reply-YES instruction.** This mirrors what trusts actually send during validation (see facts: patients are asked to confirm they still need care). Keep it neutral; validation is legitimate. The pain is that it's the *only* contact.
4. **`before-call`: the iOS in-call screen with a long timer (e.g. 23:41) and a "Keypad" hint.** No sad faces; the timer tells the story.
5. **Keep the "before" visual language system-default** (SF Pro, iOS grey, blue links) so the after screens' type and accent read as a clear upgrade in the Before/After pairs.

---

## Patterns to steal

- **Number + words on scales** (Alan pain screen): every number on a 0–10 scale gets a plain-English description, so state is never colour-only.
- **Button repeats the commitment** (CVS "Book 9:10 AM"): "Accept Thursday 9:20am".
- **Sentence-style confirmations** (Warby Parker "See you Wednesday at 9:45 a.m. at Burlingame Ave.").
- **Three promises before sharing data** (Apple Health Sharing): control, what they'll see, revocable.
- **Map + radius + named destinations** (Too Good To Go, Citizen in-map label), with a text list underneath for accessibility.
- **Group notification settings by purpose, then channel** (Zomato), with a plain-English quiet-hours footnote (Asana).
- **Persistent one-line emergency route** (Alan "Is it an emergency? Call 15"), adapted to 111/999.
- **Three-state vertical stepper** (CVS), full-sentence step copy (Bolt).
- **Ops: open-slot row + offer drawer + status legend** (7shifts, Deputy). **Grouped-by-priority worklist** (Zendesk).
- **"?" explainers that say why data is needed** (Zocdoc legal-name sheet).

## Patterns to avoid

- **Sales countdowns** (QUITTR, Pillow, BitePal, SHEIN): ticking seconds, red, "never see this again". Slot offers use a reply-by clock time and "saying no won't affect your place".
- **Precise ETAs for an uncertain queue** (CVS "Estimated delivery: Apr 30"): always a range, never a position.
- **Upsell on confirmation** (Zocdoc "Check another exam off your list").
- **Default-all data sharing** (Alan "By default, Sam will have access to all the data").
- **Colour-only severity** (Visible's yellow/orange grid, talabat's 30%-grey future steps).
- **Mascots and 3D blobs in a clinical context** (Alan bear, Wysa orbits): DESIGN.md bans them, and they undermine trust.
- **Bundling promos into the notification ask** (Uber Eats, Claude). Sooner says "No marketing. Ever."
- **Pie-chart dashboards for operational staff** (ClickUp): Priya needs worklists.
- **Using NHS branding or the NHS App look**: no NHS logo, lozenge or NHS blue. Sooner signs in *with* NHS login and is otherwise its own product.

---

---

**Your Mobbin AI usage is high this month**

Usage is unlimited during beta. If your usage stays at this level, you may need to purchase more credits once limits take effect. [View usage and plan options](https://mobbin.com/settings/billing-and-usage?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp)
