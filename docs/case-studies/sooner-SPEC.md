# Sooner: product spec

**One line:** A companion app for people on an NHS hospital waiting list in England. It shows where you are in your care pathway, lets you take short-notice cancellation slots so empty clinic and theatre time gets used, checks in on your symptoms so deterioration is spotted, and helps you get ready for treatment while you wait.

**Tagline:** Wait well. Get seen sooner.

**Positioning:** A self-initiated concept by Femi Jimoh. Imagined as a service an NHS trust could offer, signing in through NHS login. It is NOT the NHS App and must never use NHS branding (no NHS logo, no NHS blue lozenge, no "NHS" in the product name). Refer to "NHS login" only as the sign-in method, in plain text.

## Why this matters (keep claims general and defensible)

- England's waiting list for planned hospital care has been at historic highs, above 7 million cases through 2023–24 (NHS England referral-to-treatment statistics). Use "over 7 million", never a more precise invented figure.
- Millions of hospital outpatient appointments are missed every year, and short-notice cancellations often go unfilled because there is no fast way to offer them to someone who could come.
- People waiting often hear nothing for months. Trusts send "validation" letters and texts asking if you still need your appointment. Patients don't know where they are in the queue, what happens next, or who to tell if they're getting worse.
- "Waiting well" and prehabilitation (getting fitter before surgery) are NHS-recognised ideas, but patients rarely get a structured plan.

Never invent statistics. If a number isn't in this list, describe it qualitatively.

## Who it's for

- **Patient (core): Margaret**, 67, Leeds. Waiting for a right knee replacement (trauma & orthopaedics) at a Leeds hospital, referred by her GP on 14 March 2026. Retired, lives with her husband Dennis, who drives. Pain 7/10 on bad days, struggles with stairs. Uses an iPhone with larger text turned on. Can travel up to 25 miles, can come at 24 hours' notice on weekdays.
- **Carer/proxy:** Her daughter **Funmi**, 38, Manchester, helps manage appointments and is added as a helper with Margaret's consent.
- **Booking coordinator (staff side):** **Priya**, waiting list coordinator for T&O. Uses a web dashboard to fill cancelled slots.
- **Clinical reviewer:** a specialist nurse who reviews flagged check-ins.

## Pathway stages (as shown to the patient)

Referral received → First appointment (outpatients) → Tests & scans → Decision about treatment → Pre-op assessment → Surgery → Recovery.
Margaret is at **"Decision about treatment" done, waiting for surgery** — on the surgical list since 2 September 2026. Estimated wait shown as a range: "Most people at this hospital wait 18 to 30 weeks from here." Never show a precise position number ("you are 4,231st") — explain why in the case study (queues aren't first-come-first-served; clinical priority matters).

## Key facts for the UI (use consistently)

- Hospitals (fictional, never use real trust or site names): **Northgate General Hospital** and **Westfield Treatment Centre**, Leeds.
- Consultant: **Mr A. Okafor**, Trauma & Orthopaedics (fictional).
- Short-notice slot offer example: Pre-op assessment, Thursday 10 December, 9:20am, Westfield Treatment Centre, 6.2 miles. Reply within 2 hours. One-tap Accept / Can't make it.
- Check-in: every 2 weeks, 4 questions (pain at rest 0–10, pain walking 0–10, how far can you walk, sleep). Margaret's latest: pain walking 8 (up from 6), "worse since last time" → flagged for review by the specialist nurse within 2 working days. Always shows safety netting: "If you have severe pain, swelling, a fever or you can't put weight on your leg, call 111. In an emergency call 999."
- Contact preferences: push + SMS, large text, no calls before 9am.

## The funnel

### Today (before): the paper and phone experience, plus a typical generic portal
Referral letter in the post → Months of silence → Validation text ("Reply YES if you still need…") → Appointment letter with a fixed date → Phone the booking line to rearrange (hold queue) → Appointment

### New onboarding (after), 11 steps, ~4 min
Sign in with NHS login (in → continue / not verified → help to verify)
01 Is this your referral? (confirm the referral details pulled from the hospital) 
02 How are you today? (baseline symptoms: pain, mobility) **(new)**
03 What matters most? (soonest date / a specific hospital / a specific consultant) **(new)**
04 Could you come at short notice? **(new)**
05 When could you come? (days + notice period) **(new)**
06 How far can you travel? (radius + sites within it) **(new)**
07 Getting there (who drives, transport help, parking/blue badge) **(new)**
08 Anything we should know? (access needs: interpreter, BSL, large print, wheelchair, hearing loop)
09 Someone helping you? (add a helper/proxy, consent) **(new)**
10 How should we contact you? (push, SMS, email, letter; quiet hours)
11 Your waiting plan (summary: where you are, estimated range, check-in rhythm, short-notice status, first prep steps) **(new)**

## Screens to build

| File | Screens (ids) |
|---|---|
| `screens/welcome.tsx` | `welcome-splash` Splash · `welcome-hero` Welcome · `welcome-signin` Sign in with NHS login (generic, no NHS logo) · `welcome-notify` Notifications primer |
| `screens/referral.tsx` | `referral-confirm` 01 Is this your referral · `referral-today` 02 How are you today · `referral-matters` 03 What matters most · `referral-short` 04 Short notice? |
| `screens/availability.tsx` | `avail-when` 05 When could you come · `avail-distance` 06 How far (map with radius + sites) · `avail-travel` 07 Getting there · `avail-needs` 08 Access needs · `avail-helper` 09 Someone helping |
| `screens/plan.tsx` | `plan-contact` 10 Contact · `plan-summary` 11 Your waiting plan · `plan-pathway` Home: your pathway tracker · `plan-estimate` Estimated wait explained |
| `screens/home.tsx` | `home-offer` Short-notice slot offer · `home-accepted` Booked + prep checklist · `home-checkin` Fortnightly check-in · `home-flagged` Check-in result: flagged for review, with safety netting · `home-prep` Getting ready (prehab exercises) |
| `screens/clinic.tsx` | Staff web views in a browser frame (1280×800): `clinic-backfill` Cancellation backfill board · `clinic-review` Clinical review queue |
| `screens/before.tsx` | `before-letter` Referral letter (paper) · `before-sms` Validation text in Messages · `before-portal` Generic patient portal appointments list · `before-call` Call-to-rearrange (phone hold screen) · `before-register` Generic portal registration form |

Funnel steps show `FunnelBar step={n} total={11}`.
