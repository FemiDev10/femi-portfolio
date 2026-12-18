# Last Things: best-in-class craft study

A study of the iOS apps that set the bar for interface craft, across any category, to raise the quality of Last Things (a UK banking concept for sorting out a parent's money after they die). The earlier study (`design-study.md`) looked only at finance apps. This one deliberately does not: the lessons come from Apple's own apps, Nike, Airbnb, Phantom, Linear, Things, Headspace, Oura, Strava and others, then get translated back to a sensitive banking context.

Source: Mobbin (iOS), studied December 2026. Every screen cited below links to its Mobbin page. Reference images saved in `refs-best/`.

> Method note. I looked at each returned screenshot, not only the metadata. Measurements (point sizes, spacing) are estimated from 390pt-wide screenshots and rounded to the nearest common iOS value; treat them as ±2pt.

---

## Evidence log (written as the study ran)

### Apple Wallet
- Apple Card detail: the card itself is the hero (a soft mesh-gradient material, no text on it besides the logo), then a 2-up tile grid where the balance is a ~28pt bold numeral with a 13pt secondary line under it. The "Nothing to Pay" tile has a single large check, no explanatory chrome. [Apple Card detail](https://mobbin.com/screens/e5c938d7-50d2-44b5-925f-5450cadc2713?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/apple-wallet-apple-card-balance-tiles.webp`
- Boarding pass: content typeset like a printed ticket. Tiny all-caps 9pt labels (SEAT, GATE) sit above 30pt light-weight values ("DXB → SIN"). Hierarchy is entirely size and case; no boxes inside the pass. [Boarding pass](https://mobbin.com/screens/fe3800b2-59af-4229-9412-115dcb51c881?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Card added: one 44pt outlined check under the card, one word "Done". [Card added](https://mobbin.com/screens/f6094101-de0a-445d-bb32-19b0f938bdc3?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Destructive action copy is specific about consequences, including what it will *not* do: "This will not cancel or make changes to your order with the merchant." [Delete order alert](https://mobbin.com/screens/cf1c45dc-b82e-42fc-a6a9-b4543b2cff77?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Weakness worth noting: the sharing-type screen uses the exact generic pattern to avoid (gradient circle icon + grey card + chevron). Even Apple slips. [Type of user](https://mobbin.com/screens/f7979e06-72e6-4397-b678-335782e44550?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Apple Health
- Summary: 34pt bold large title over a soft multicolour gradient that fades into the system grouped background. Cards are white on F2F2F7, but each card's *category label* is coloured (orange Steps, purple Sleep, teal State of Mind) and set at 15pt semibold with a matching glyph; the value is 28pt bold with the unit in 17pt secondary ("1,552 steps"). Colour is a category code, never decoration. [Summary](https://mobbin.com/screens/e60672f4-262f-478f-9326-6a6a2262f43f?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/apple-health-summary-pinned-cards.webp`
- Highlights: a sentence is the headline ("Your steps are on track for this point in the day."), then the chart. Today vs Average shown side by side, today in category colour, average in grey. [Steps highlight](https://mobbin.com/screens/ee42f048-62bf-4c45-af1c-9d4613c4398e?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/apple-health-steps-highlight-chart.webp`
- Articles: full-bleed commissioned editorial illustration (paper-cut, painterly), not stock icons. Gives a clinical app warmth. [Articles](https://mobbin.com/screens/f0eab1e1-765e-449c-82c5-8071c57d65cf?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/apple-health-articles-editorial-illustration.webp`
- Blood pressure: the range is the headline ("115–120 / 75–80 mmHg", 30pt), unit in small grey; tiny coloured glyph keys (● systolic, ◆ diastolic) replace a legend box. [Blood pressure](https://mobbin.com/screens/f6471b67-8921-4d71-826b-476849a1ec61?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Cycle detail: big "9 days" numeral with the unit smaller and lighter, then a dense grid. Export PDF as a plain text link top-right. [Cycle detail](https://mobbin.com/screens/fd0a3f92-31e3-4505-81eb-45d10b28013d?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Apple Fitness
- Paused ring: the empty ring stays (dark grey track), with the state written *inside* it: "Your ring is currently paused. Resuming September 26". The object that normally shows progress becomes the place that explains why there is none. [Ring paused](https://mobbin.com/screens/efde5767-3eb5-492d-b6a1-427e93f0dfc9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/apple-fitness-ring-paused-state.webp`
- Week strip of tiny rings (M T W T F S S) above the hero ring: history compressed to a glanceable row.
- Awards: a single physical-looking metal badge at ~240pt fills the screen; locked state is the same badge drawn as a line outline. Earned vs not-yet is shown by material, not by a lock icon. [Award earned](https://mobbin.com/screens/ef801eab-0b55-4042-8763-0f980714b094?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) / [Award not earned](https://mobbin.com/screens/e1e1cef8-0e53-405f-b4e1-2e77d5aef0ea?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Pure black background; metric colours are the ring colours (red Move, green Exercise, cyan Stand) reused as text colour for values.

### Apple Weather (and Not Boring Weather)
- Apple Weather: city in 34pt regular, temperature in ~96pt *thin* weight, condition and H/L in 17pt semibold. Everything sits on a live sky; modules are translucent material panels with a 12pt all-caps header ("10-DAY FORECAST"). Temperature ranges are drawn as a gradient bar between low and high, positioned on a shared scale so days compare visually. [Weather](https://mobbin.com/screens/f7e0b42a-b5ea-4e48-9fb4-0ab3f04d7064?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/apple-weather-hero-numeral-material.webp`
- (Not Boring) Weather: the temperature "20" is a 3D extruded numeral ~300pt tall, filling half the screen; tiny monospace city label. Shows how far "one dominant element" can go. [Not Boring Weather](https://mobbin.com/screens/673fc40a-2bcb-49ad-9603-5b6ae9fc54aa?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/notboring-weather-giant-numeral.webp`

### Apple Photos
- iOS 18/26 Photos: the content *is* the interface. Library is an edge-to-edge grid with 1pt gutters, the hero photo full width. Title "Library" 34pt bold with a 15pt date subtitle beneath. Floating glass tab bar and a separate floating search circle. [Library](https://mobbin.com/screens/3d260ff3-f34a-4648-b16d-f2757e5f9858?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Empty Memories: grey placeholder with a 15pt semibold title and 13pt secondary explanation of *why* it is empty and *what will make it fill*. [Collections empty](https://mobbin.com/screens/b6b5c417-ae5e-412b-8fec-a1776773188f?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Nike Run Club
- Run summary: distance "2.02" in Nike's condensed heavy *italic* (Futura Condensed ExtraBold Oblique, ~72pt), "Miles" in 15pt grey below. Then a 3×2 grid of secondary stats at 20pt medium with 13pt grey labels, no dividers, no boxes. The map follows edge to edge. [Run summary](https://mobbin.com/screens/fdd8734e-60a2-4e86-a070-6744a05e4a7d?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/nike-run-club-run-summary-italic-numeral.webp`
- The same italic numeral carries into the Live Activity and widgets: the brand lives in the numerals, not the logo. [Live Activity](https://mobbin.com/screens/d38460ae-5e16-455a-9452-aa8a59d12e42?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) / [Widgets](https://mobbin.com/screens/d13a938a-ea9f-42bd-a050-d44a65d131f3?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Run screen: one huge orange START disc (~120pt) is the only colour on screen. [Run](https://mobbin.com/screens/f4f49c14-69af-4d0b-ae3a-e9c187981ff9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- In-run landscape: "3.75" rotated and set at ~110pt, everything else ~24pt. [Landscape run](https://mobbin.com/screens/c9eb6b69-dd81-4527-97a5-84df9ab113c5?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- History grouped by month with a summary line under each month heading ("10 runs 42.53mi 9'49''/mi"): a group header that carries data. [All activity](https://mobbin.com/screens/c20a7fbc-a50f-4f54-8d4f-4fec4bf84ca1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/nike-run-club-activity-month-grouping.webp`

### Phantom
- Home: true black, balance "$9.64" ~44pt semibold, change line below with the percent in a small grey capsule. Lists are set without containers: token rows are just avatar + name + right-aligned numbers with green/red change. One brand colour (lavender #AB9FF2-ish) used for the active tab and the floating + button only. [Home](https://mobbin.com/screens/e90f63a8-3b8a-4cb8-9649-6941f725eeb3?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/phantom-home-balance-dark.webp`
- Section headers are 22pt bold with an inline chevron ("Tokens >"), the header itself is the link. [Watchlist](https://mobbin.com/screens/fce762f8-5072-41b8-9a33-a7cb543d0fdd?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Custom 3D-ish illustration with personality (ghost mascot, key) used at moments of onboarding/recovery. [Recovery phrase entry](https://mobbin.com/screens/d81ac413-5a15-444f-86b1-8fe4f9469183?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Watch-only account state is a full-width quiet banner with an eye glyph: "You are watching this account". [Watch-only](https://mobbin.com/screens/f6bd33ca-55d6-4d79-bd95-133cb6061082?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Sensitive moment: the recovery-phrase screen leads with a solid red block, "Do *not* share" with the "not" underlined. Severity is expressed by one bold block, the rest of the screen stays calm. [Recovery phrase](https://mobbin.com/screens/dc80004b-dc7a-4ca2-b8c9-5dbe844a3ce0?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Airbnb
- Reservation details: no containers at all. Sections are 17pt semibold labels ("Who's coming", "Confirmation code", "Cancellation policy") with 17pt regular values under them, separated only by ~28pt of space. A single 1pt rule separates major groups. The cancellation policy is written as plain dated sentences ("Free cancellation before 15:00 on 24 September"). [Reservation details](https://mobbin.com/screens/f820bfa1-77a5-4adc-bc47-aa22ab860c1b?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/airbnb-reservation-details-no-containers.webp`
- Trip sheet over a map: the stay is a photo card, then a *day rail* on the left ("Mon 4", "Wed 6") with check-in / checkout as illustrated door objects. Dates become a spine. [Trip sheet](https://mobbin.com/screens/f062fe34-de67-40e2-9658-3920dfc8d890?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/airbnb-trip-sheet-day-timeline.webp`
- Listing: 22pt semibold section headings ("What this place offers") over line-icon + 17pt label rows with no row dividers; one Rausch-pink CTA per screen in a sticky footer that also carries the price with the old price struck through. [Amenities](https://mobbin.com/screens/dd7c124f-a377-4596-9cd5-206e575c93b1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) / [Accessibility](https://mobbin.com/screens/df3523e0-6209-461c-af3a-8b2ee4cbb8ba?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Airbnb Originals: a single rendered golden feather object on warm off-white, centred, with a 22pt heading. Their 2025 redesign moved to tactile 3D objects instead of flat icons. [Originals](https://mobbin.com/screens/de29503a-6712-450b-a5d9-aaf2c15bc7d5?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Pending state: a photo with a white "Pending" label pinned to it, then one plain sentence: "You'll receive a response within 24 hours." The wait has a deadline. [Pending reservation](https://mobbin.com/screens/eba2815a-8ded-4352-a19c-f0da3352df29?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Uber
- Safety checkup: 34pt bold heading over a radial illustration, then a checklist where each row is a hollow circle or a filled green check, 17pt semibold title, 15pt grey description. Completed vs not is a glyph, not a colour panel. [Safety checkup](https://mobbin.com/screens/e93a2415-cec1-4cf2-a139-1db7911e1cb1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/uber-safety-checkup-checklist.webp`
- Scheduled ride: pickup → dropoff drawn as a vertical line with a dot and a square (start/end glyphs), "Things to keep in mind" with wait time and cancellation policy in plain language before the Cancel button. [Scheduled ride](https://mobbin.com/screens/fa3ad858-ff85-4690-8fa3-86b9f191d6ef?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Uber Move typeface (custom geometric grotesk), black primary buttons full width, white surfaces. Brand is almost entirely black + white + type. [Safety check-ins](https://mobbin.com/screens/f850dfe4-1570-485d-b97c-e3d45ea1b7f9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Cash App
- Cash balance: "$21.00" ~52pt bold centred, a single outlined capsule below it for the only setting ("Overdraft coverage Off >"). Then "Account details" as a 22pt heading with label rows and a copy glyph at the far right, no cards. "How to use these numbers" is an underlined text link. [Cash balance](https://mobbin.com/screens/0f13550c-4d54-450f-a992-5c5295e2f603?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/cash-app-cash-balance-plain-sections.webp`
- Money tab: cards on a near-white background with the label at 15pt and the value at 34pt; a hide-balance eye glyph top right. [Money](https://mobbin.com/screens/968d4ec4-578a-47ec-8c6d-4d249af10544?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Earnings: monospace axis labels ($100, $50, $0) on the chart, a tell of a designed number system. Empty state is one line: "Earnings will appear here." [Earnings](https://mobbin.com/screens/80bc3ee0-fc2b-47c4-91b1-d4b2c8d196ef?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Cash App's newer dark home uses large 24pt sentence-case statements inside tiles ("A goal makes saving easier") and a command bar "I want to...". [Dark home](https://mobbin.com/screens/d0320495-16a1-47cd-8164-d1fb9c7adc94?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Public (stand-in for Robinhood, which Mobbin does not return for iOS)
- Deposit initiated: a dated vertical timeline. Each step has a 13pt grey date above ("Today", "Thursday, July 30") and a 17pt semibold step name; done = filled blue check, current = ring with dot, future = empty ring. One black Done button. This is the closest pattern to a probate tracker found anywhere. [Deposit timeline](https://mobbin.com/screens/812d3d3c-4f38-4e60-83d4-380f52f8f7dc?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/public-deposit-dated-timeline.webp`

### Wise
- Balance: flag disc + "SGD balance" at 17pt, then "24.50 SGD" ~40pt heavy (Wise Sans), four circular lime action buttons with 13pt bold labels. Bright green (#9FE870) is the action colour and nothing else. [SGD balance](https://mobbin.com/screens/e7416f1a-9907-4508-8a93-f8e38e383132?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Disclaimers sit as 12pt grey text directly under the thing they qualify ("Capital at risk..."), not in a separate legal block. [Interest](https://mobbin.com/screens/e72fc6ed-8512-444a-81b4-e999cb414198?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Painterly illustration (a flower with a coin) in promos, a deliberate break from fintech 3D-coin clichés.

### Revolut
- Home: a full-bleed saturated gradient (electric blue to black) behind a centred "US$1.49" where the pence are set at ~50% size, superscript-aligned. Dark glass action circles. [Home](https://mobbin.com/screens/dad40228-042e-4bff-abf4-6c8cee4d9bcb?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Onboarding headline in condensed uppercase (Aeonik Pro Extended feel), very tight leading: "EASY TO PAY AT HOME AND AWAY". [Welcome](https://mobbin.com/screens/f1849dd9-ff56-4a81-af5a-5e670526fa67?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Takeaway is narrow: the split-size currency numeral is worth stealing; the gradient-plus-glass-card home is not right for grief.

### Linear (mobile)
- My issues: a borderless list where each row starts with a 14pt *status glyph* that encodes state by shape: dotted circle = backlog, empty circle = todo, half-filled yellow = in progress, filled purple check = done. Avatar at the far right. No cards, no dividers, 36pt row height. [My issues](https://mobbin.com/screens/da5b1f34-e51d-45c9-90aa-ba08e5684afa?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/linear-my-issues-status-glyphs.webp`
- Issue detail: 13pt grey ID above a 28pt bold title, properties as a wrapping row of small tokens, then an *Activity* timeline with hairline connectors and 13pt grey timestamps. [Issue detail](https://mobbin.com/screens/ed788cb0-3715-4383-9cbd-783d2a55bdf8?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/linear-issue-activity-timeline.webp`
- Toast after destructive action: dark capsule "Issue deleted" with a green check, bottom-centre above the toolbar. [Deleted toast](https://mobbin.com/screens/da5b1f34-e51d-45c9-90aa-ba08e5684afa?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Things 3 (Apple Design Award winner, 2017)
- Today: 28pt bold title with a single coloured glyph (yellow star). Calendar events shown as a quiet grey block at top with times coloured by calendar. Then a borderless list: 20pt checkbox squares, 17pt titles, 13pt grey project name below. "This Evening" is a sub-heading with a moon glyph and a 1pt rule. [Today](https://mobbin.com/screens/feadd020-045b-477e-b54f-d4c405995a58?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/things3-today-list-no-containers.webp`
- Project: title with a progress *pie* glyph in front (empty circle that fills as to-dos complete); deadline shown as "Thu, Mar 30 · 14 days left" in grey after the date. [Project](https://mobbin.com/screens/ff5ef47a-ab1f-4138-812c-f0169388180c?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- New items arriving: a soft yellow banner "You have 1 new to-do [OK]" and the new row gets a yellow dot, then the row briefly highlights yellow. State change is shown by a gentle wash, not a modal. [New to-do](https://mobbin.com/screens/e90634cd-7e0b-4852-9fc6-f57a017276b6?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) / [Highlight](https://mobbin.com/screens/edf4fbc7-d3e0-4666-a709-4fe12f672689?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Expanded to-do: the row lifts into a white card with a shadow, everything else dims; a dark floating toolbar (Move, Delete, More) appears at the bottom. The "magic" is that the list item becomes the editor in place. [Expanded to-do](https://mobbin.com/screens/fd763141-17b8-4879-91ba-0cf983a4c434?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Headspace
- Today: "Your essentials" as a vertical path. Done steps have a green check on a dashed spine, the current one is a big yellow card with a character illustration, future ones are greyed rows. A day is a journey with one thing in focus. [Essentials](https://mobbin.com/screens/e7803ebc-bcb1-4a3b-a73c-31135b536c30?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/headspace-essentials-progress-path.webp`
- "Talk things out" with prompts like "Something's on my mind": entry points written in the user's own voice.
- Player: the whole screen is a warm layered-hill illustration, title "Perspective" 28pt in Headspace Apercu-like rounded sans, a single dark play disc. Accessibility settings (captions, haptic assistance: "Gentle vibrations tell you when to look at your device") live in a sheet over it. [Player settings](https://mobbin.com/screens/fc2d5a3a-0efe-45bc-9cfb-9c5806971db9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Welcome: one full-bleed blue field, one sentence, one white Begin pill. "Let's start with a short exercise to help you get settled." [Welcome](https://mobbin.com/screens/e121d7d9-c68f-458f-92f6-9005ce032596?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Oura
- Sleep: a *serif* display headline (Oura uses a high-contrast editorial serif) for the human sentence ("Your first Sleep Score!", "Counting sheep?"), with the score "73" in a 56pt *light* sans and the rating "GOOD" as tiny tracked teal caps next to it. Contributors are a borderless list where each row has a 2pt progress bar under the label, value right-aligned. [Sleep](https://mobbin.com/screens/ded88fa6-85b6-460f-89b9-9eb71fcd2ef9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/oura-sleep-score-serif-headline.webp`
- Bedtime: full-bleed night-sky photograph, a moon glyph, and the serif headline "Bedtime's approaching" at ~32pt. The interface knows what time it is and changes mood. [Bedtime](https://mobbin.com/screens/f861b807-74b7-4bcb-a194-853f10408071?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/oura-bedtime-photographic-serif.webp`
- Empty state: "No Readiness Score — yet." The em dash + "yet" turns absence into anticipation; the contributor list still renders with empty bars so the shape of what's coming is visible. [No score yet](https://mobbin.com/screens/f2b123f2-bf28-4fc4-83b7-b4d4a7f91ab1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/oura-no-score-yet-empty-state.webp`
- Chronotype: an arc chart with three labelled points (ASLEEP / MIDPOINT / AWAKE) and times beneath; then long-form serif-headed explanation. [Chronotype](https://mobbin.com/screens/fbde9f0d-93b2-4b5c-a3ab-660c2c4d30e4?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Sleep timeline: a single horizontal line with gaps for wake periods, start and end times beneath it. The simplest possible chart. [Home sleep card](https://mobbin.com/screens/f5819b11-eeef-42b8-bf87-8f724b4cbef1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Strava
- Recording: three stacked numerals, each a different size by importance: elapsed time ~40pt, split pace ~110pt, distance ~72pt, all heavy tabular figures; 13pt grey labels with the unit in brackets ("Split avg. pace (/km)"). A single orange Pause pill in a bottom sheet. [Recording](https://mobbin.com/screens/f8747488-3929-468c-a75f-cb9cd86fe90c?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/strava-recording-giant-tabular-numerals.webp`
- Feed card: the title "Morning Run" is 22pt bold, then a stat row of four (Distance / Pace / Time / Achievements) with 13pt labels *above* 20pt values, then an edge-to-edge map. [Feed](https://mobbin.com/screens/f9216faa-47b8-4b6c-9e69-6464b21c3d74?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Laps: the table is set like a spreadsheet with tabular figures; the selected lap gets a 3pt orange bar at the left edge only. [Laps](https://mobbin.com/screens/f99cb5ad-6c1e-456b-9bfc-5542dd13611a?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Pace zones: horizontal bars with Z1–Z6 labels and the percentage at the bar end; colour ramps light to dark within one hue. [Pace zones](https://mobbin.com/screens/f6727516-9ca6-40fc-b885-37f457f8ceaf?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Privacy note set inline with a lock glyph: "Only you can view this activity. It won't appear on segment leaderboards..." [Privacy line](https://mobbin.com/screens/f6b18597-ed12-4014-98bb-7da449d3ad85?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Gentler Streak (Apple Design Award 2024, Social Impact)
- Workout detail: a 2-column grid of stats with no boxes, value 24pt heavy and unit 15pt bold in the same baseline ("93bpm", "147kcal"); the unit is visibly smaller but not lighter, so the number reads as one object. [Workout stats](https://mobbin.com/screens/d52cd871-49fa-4ccb-b944-cb4a60ffed0d?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/gentler-streak-activity-numbers-units.webp`
- Comparisons are framed against the user's own normal: "Progress vs. typical Wednesday". [Steps](https://mobbin.com/screens/fafd08b1-1bd3-4395-add9-f9e9f59bdbba?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Mascot is a soft orange blob ("Yorhart") used as the tab icon: brand warmth through one shape. Energy screen: "You've burned 147 kcal" with the number at ~44pt. [Energy](https://mobbin.com/screens/ce1d6ffa-7dcc-457d-b323-9d70f0e4c5e1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Aave app (built by the team behind Family wallet, which Mobbin does not list)
- Balance "$15.50" where the cents are ~60% size and the same weight; review sheet shows "$2" at 52pt with "Arriving Today" under it, then three label/value rows and a single slide-style confirm. The amount and when it lands are the whole message. [Review](https://mobbin.com/screens/08197ae3-8325-4762-87d7-19d270686065?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/aave-family-review-sheet-arriving-today.webp`
- Family's signature (soft, physical sheets that grow out of the button that opened them) is visible here as a rounded sheet with 32pt corner radius, inset from the screen edges by 8pt. [Withdraw sheet](https://mobbin.com/screens/70748f3a-39b7-4c4c-a689-acb3ac3ddd8b?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Opal
- Onboarding: a rolling numeral wheel "30 years / **31 years** / 32 years" with the middle value large and saturated, neighbours smaller and faded: a slot-machine reveal for one sobering number. [31 years](https://mobbin.com/screens/fc3f2fbd-6a46-4fbb-94ca-90aae5db1ec5?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/opal-rolling-years-numeral.webp`
- Timer: a rendered LCD-display object (segment digits behind glass) over a dark photographic background, plus a ruler-style scrubber for duration. A material that makes time physical. [Timer](https://mobbin.com/screens/ef91eca7-9f2b-4980-b222-7a5ab0249cd9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/opal-timer-lcd-material.webp`
- Home: a barcode-like chart of hundreds of thin vertical lines in a green-to-red gradient, "You" vs "Average" marked under it. [Home](https://mobbin.com/screens/ff0db889-bc41-4598-839a-f019972b8563?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Bevel
- Three ring dials (Strain / Recovery / Sleep) with a 1pt neumorphic bezel; when there is no data the ring shows "–%" rather than 0%. [Home empty](https://mobbin.com/screens/7d6cdcff-945b-47f6-a22f-0d9fca59c4a4?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) / [Home](https://mobbin.com/screens/1ae91520-000e-4722-ba34-69f1a3cbf5d4?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Stress dial sits over a soft watercolour mountain image; explanatory paragraph headed with an emoji and a sentence-case title. [Stress](https://mobbin.com/screens/f597915f-64da-42ae-b894-2ded0948b85f?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Arc Search
- Browse for Me: a full-screen soft gradient field with a tilted page thumbnail and "Summarizing for you..." in 15pt grey: waiting is shown as a calm object in motion, not a spinner. [Summarizing](https://mobbin.com/screens/eab25767-7bce-4b7b-a338-5c2f459ae3cd?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Onboarding headline mixes roman and italic in one line ("Let Arc *search* and *summarize* for you"). [Onboarding](https://mobbin.com/screens/f8dbdd04-1b11-4297-a485-b041e7d05a2e?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Spotify
- Now playing: the canvas/video fills the top 60%; title 22pt bold, artist 15pt grey, then a 2pt scrubber with times in 11pt. Background colour is sampled from the artwork. [Now playing](https://mobbin.com/screens/ea9de8a4-a66d-4915-8af8-2c10e3807cb6?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- DJ: one hand-drawn-feeling green ring on a flat blue field. Brand identity from one shape and two colours. [DJ](https://mobbin.com/screens/e5a03920-10ee-4981-a704-7f90611987f3?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Notion
- Page: 30pt bold title, 17pt body, nothing else on screen; tools are hidden in floating circles at the bottom. Typeface choice (Default / Serif / Mono) is offered per page as three "Ag" specimens, the type is the control. [Actions sheet](https://mobbin.com/screens/ee317f0a-d52d-4dee-98db-60918c55de7b?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) / [Page](https://mobbin.com/screens/f82dc43f-52d2-4936-a65a-39cd23ad2ef1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Nike (shopping app)
- Product storytelling: full-bleed lifestyle film stills at 100% width, followed by a 22pt headline ("No-slip grip") and 15pt body. Each section is image → headline → two lines, repeated; the rhythm is the design. [PDP](https://mobbin.com/screens/e049b242-46ae-49ec-8559-22356499bb8e?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/nike-pdp-editorial-fullbleed.webp`
- Quantity picker: a plain wheel in a sheet with "Remove" as the top value in the wheel, so deletion is one more step of the same gesture. [Bag quantity](https://mobbin.com/screens/f0294b2d-fed4-4cdb-b952-306909837816?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### Journalling and reflection apps (stand-in for Apple Journal, which Mobbin does not return)
- How We Feel: dark screen, the AI prompt in italic grey, the user's answer in 28pt white, a "Try something else" menu, and a permanent quiet line at the bottom: "If you are in crisis, get professional support here." [Reflect](https://mobbin.com/screens/6eb1a996-a775-4313-b097-8307ee3b06fd?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/how-we-feel-reflect-crisis-line.webp`
- 5 Minute Journal: centred serif quote at 22pt on warm paper (#F3F1EC-ish), small tracked caps attribution, then prompts as 11pt tracked caps labels over 17pt answers. [Journal](https://mobbin.com/screens/0440db77-d1df-4874-891b-747ac8e987bf?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Atoms: a yes/no question answered by tapping one of two big circles (filled warm orange vs outline), serif question. [Reflection](https://mobbin.com/screens/87b3b438-9a74-496d-a684-e67de5324148?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

### How others handle death in-product (for contrast)
- Instagram "Memorialize after death": plain heading, one sentence, legacy contact row, and the reversible option in a quiet link: "If you change your mind, you can delete your profile after death." Calm, factual, no imagery. [Memorialize](https://mobbin.com/screens/6f095e61-866e-4958-9fc0-ba741f11c6fa?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Google "Make a plan for your digital legacy" sits in a list with a line icon, same weight as "Delete a Google service". [Google data](https://mobbin.com/screens/556ee6ed-4a5d-44a0-9b9a-a05797a0e689?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- Fidelity "Beneficiaries": the plainest possible list. Proves that "serious" usually defaults to "undesigned"; there is room to do better.

### Flows studied (motion and state)
- **Airbnb, withdrawing a request** (3 screens): details → bottom sheet with a single orange warning glyph, "Are you sure?", the consequence ("You'll be refunded if you don't get a response"), and a human detail: a moon glyph and "It's currently 02:43 for them." → same sheet morphs to a green check, "Your request was withdrawn". The sheet does not dismiss between confirm and result; the outcome replaces the question in place. [Flow](https://mobbin.com/flows/3d514dcf-ac69-4d69-b6cf-99824c345abf?tab=screens&utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) — `refs-best/airbnb-withdraw-sheet-their-local-time.webp`
- **Airbnb, cancelling a reservation** (6 screens): before the destructive button there is a full refund breakdown: "You've paid $201.54 / Your refund $201.54" as two 22pt numbers, then line items with "of $161.00 paid" in grey under each, then one sentence on timing ("within 10 business days"). [Flow](https://mobbin.com/flows/1fc3307f-6975-43c7-a067-5b35865f3dbd?tab=screens&utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- **Phantom, sending a token** (10 screens): home → recipient search (people with avatars, not addresses) → Summary with a 52pt "1 USDC", "~$0.99" under it, three rows (To / Network / Network fee) → Recent Activity where the item sits under a "Pending" heading at the top before moving into a dated group. State change is shown by *where* the row lives. [Flow](https://mobbin.com/flows/3316db6f-f0a1-4c33-b8a3-c6e3facb6ca5?tab=screens&utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)
- **Duolingo, completing a lesson** (13 and 23 screens): correct answer → bottom panel slides up in green with "Awesome!" and a burst; streak bar at top grows and changes colour; "PERFECT" stamped in 3D type; reward chest opens with gems flying. Errors use a pink panel with the correct answer, never a modal. The lesson: every state change has its own *colour field* sliding from the same place, so the user learns where to look. Only the "panel from the bottom with a verdict" mechanism is transferable to Last Things; the celebration is not. [Flow A](https://mobbin.com/flows/c199f9a9-7a91-4795-8ba5-5a3c24847009?tab=screens&utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp) / [Flow B](https://mobbin.com/flows/706ba483-579e-4628-9903-ba0809870d18?tab=screens&utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp)

---

## 1. Apps studied, and why each is a benchmark

32 apps, roughly 200 screens viewed across 31 screen searches and 4 flow searches (about 60 flow screens). Reputation is noted only where I could verify it; otherwise the reason given is what the screens themselves show.

| App | Category | Why it is a craft benchmark |
|---|---|---|
| Apple Wallet, Health, Fitness, Weather, Photos, Maps | Apple first-party | Set the iOS grammar: large titles, grouped lists, materials, Liquid Glass tab bars (iOS 26). Health and Fitness are the reference for data display. |
| Things 3 | Productivity | Apple Design Award 2017 (its second ADA, after 2009) [^things]. Famous for list typography and in-place editing. |
| Gentler Streak | Fitness | Apple Design Award 2024, Social Impact [^ada24]. Compassionate framing of data. |
| Nike Run Club, Nike | Sport, retail | Typographic brand carried entirely by numerals; editorial product storytelling. |
| Strava | Sport | Densest data in the set, still readable. |
| Oura | Health | Serif-led editorial voice on dark; best empty states in the study. |
| Headspace | Wellbeing | Warm illustration system, journey-shaped home. |
| Airbnb | Travel | Containerless detail pages; most careful cancellation/refund flows found. 2025 redesign introduced 3D objects. |
| Uber | Mobility | Black/white/type brand; plain-language safety and policy copy. |
| Linear | Productivity | Status glyph system; activity timelines. |
| Notion | Productivity | Type as the interface; minimal chrome. |
| Arc Search | Browser | Apple Design Award 2024 finalist (TechCrunch coverage of nominees) [^tc]. Waiting states as calm motion. |
| Spotify | Media | Colour sampled from content; one-shape brand moments (DJ). |
| Phantom | Crypto wallet | Named in the brief for its craft reputation (not award-verified here); the screens bear it out: containerless dark lists, place-based state. |
| Aave app (Family team) | Wallet | Fluid sheets and split-size currency. Family itself is not on Mobbin. |
| Opal | Screen time | Physical materials (LCD timer), single dramatic numeral reveals. |
| Bevel | Health | Dial-based summary, honest "–%" when no data. |
| (Not Boring) Weather | Weather | The extreme of "one dominant element". |
| Cash App, Wise, Revolut, Public | Money | Included only for number setting and transfer timelines, which they do well. Not used as layout models. |
| Duolingo | Learning | Motion/feedback only: verdict panels and state colour fields. |
| How We Feel, 5 Minute Journal, Atoms | Reflection | Stand-ins for Apple Journal (not on Mobbin): prompts, serif, crisis line. |
| Instagram, Google, Fidelity | Contrast set | How big products handle death and legacy today (factual, undesigned). |

**Not available on Mobbin iOS** (searched, zero or off-target results): Apple Journal, Find My, Apple Settings, Flighty (ADA 2023 [^ada23]), Robinhood, Family, SNKRS, Crouton (ADA 2024 Interaction [^ada24]). Replaced with the nearest equivalents noted above.

[^things]: [MacRumors, 2017 ADA winners](https://www.macrumors.com/2017/06/07/2017-apple-design-award-winners-announced/); [Cultured Code blog](https://culturedcode.com/things/blog/2017/06/back-from-wwdc/).
[^ada24]: [Apple Design Awards 2024](https://developer.apple.com/design/awards/2024); [Apple Newsroom](https://www.apple.com/in/newsroom/2024/06/apple-announces-winners-of-the-2024-apple-design-awards/).
[^tc]: [TechCrunch, May 2024](https://techcrunch.com/2024/05/28/apples-design-awards-nominees-highlight-indies-and-startups-largely-ignore-ai-except-for-arc).
[^ada23]: [Apple Design Awards 2023](https://developer.apple.com/design/awards/2023).

---

## 2. Signatures and what to steal

One line on what makes each app recognisable with the logo covered, then the 2–4 moves worth taking. Evidence links are in the log above.

| App | Signature (logo covered, you'd still know it) | Steal |
|---|---|---|
| Nike Run Club | Heavy condensed *italic* numerals (Futura Condensed ExtraBold Oblique) as the hero of every screen, widget and Live Activity | (1) One typeface reserved for the key number only. (2) Secondary stats in a 3-column grid with no dividers. (3) Group headers that carry a summary ("10 runs · 42.53mi"). |
| Apple Fitness | Rings on pure black; metric colours reused as text colours | (1) Write the state *inside* the progress object when progress has stopped ("Your ring is currently paused. Resuming September 26"). (2) Earned vs not-yet shown by material (metal vs outline), not a lock icon. (3) A 7-day strip of mini-rings as history. |
| Apple Health | Coloured category label + big number + unit in grey; editorial illustration | (1) A sentence as the headline of a chart. (2) Colour = category, used on the label and glyph only. (3) Commissioned illustration for explanatory content. |
| Apple Wallet | The object (card/pass) is the screen | (1) Ticket typesetting: 9pt caps labels over 30pt values. (2) Destructive copy that says what it will *not* do. (3) Card-as-hero with a mesh material, no text on it. |
| Apple Weather | Ultra-thin 96pt numeral on a live sky; translucent modules | (1) Thin weight for the hero number, semibold for the condition. (2) Range bars on a shared scale. |
| Oura | Editorial serif headline + light sans numeral + tiny tracked rating | (1) Serif for human sentences, sans for data. (2) "No Readiness Score — yet." (3) Contributor list with 2pt bars, no cards. (4) Mood shifts with time of day. |
| Things 3 | Quiet borderless lists, a single coloured glyph per heading, in-place expansion | (1) 13pt grey context line under each item. (2) "14 days left" in grey after a date. (3) New items arrive with a soft yellow wash, not a modal. (4) The row becomes the editor. |
| Linear | Status glyph language (dotted / empty / half / filled) | (1) Shape-coded status at 14pt, readable in greyscale. (2) Activity timeline with hairline spine and 13pt timestamps. |
| Airbnb | Containerless detail pages; Rausch CTA in a sticky footer; 3D objects | (1) Label/value sections separated by space alone. (2) Refund breakdown before the destructive button. (3) Confirmation sheet that morphs into the result. (4) Human context in the warning ("It's currently 02:43 for them"). |
| Phantom | True black, one lavender, lists without containers | (1) Section header *is* the link ("Tokens >"). (2) Pending items live in their own group at the top, then move. (3) Severity expressed by one solid block, rest calm. |
| Strava | Stacked tabular numerals sized by importance | (1) Three numbers, three sizes, one screen. (2) Labels above values in feed rows. (3) Selected row marked by a 3pt edge bar only. |
| Headspace | Warm illustrated fields and a journey-shaped "Today" | (1) Done/current/next as a dashed vertical path with one item enlarged. (2) Entry points in the user's voice ("Something's on my mind"). |
| Gentler Streak | Comparison to *your* normal, value + unit as one object | (1) "vs. typical Wednesday". (2) Unit smaller but same weight. |
| Opal | Physical materials and slot-machine numeral reveals | (1) One sobering number revealed with its neighbours faded. (2) A rendered object to make an abstract quantity tangible. |
| Uber | Black, white, Uber Move, plain policy copy | (1) Checklist rows: hollow circle vs filled check. (2) Route drawn as dot → line → square. |
| Aave (Family team) | Inset rounded sheets, split-size currency | (1) Amount + "Arriving Today" as the whole confirm message. (2) Pence at ~60% size, same weight. |
| Notion | Type is the interface | (1) Offer Serif as a reading mode. (2) Hide tools in floating circles. |
| Spotify | Background sampled from content | (1) One colour field from one image. |
| Arc Search | Gradient field + tilted page while waiting | (1) Waiting shown as an object being worked on, with a verb ("Summarizing for you..."). |

---

## 3. Craft principles (38)

Each is written so it can be checked on a screen. Evidence uses the links in the log; short labels here refer to those entries.

### Typography

1. **One hero number per screen, at least 2.5× the body size.** Body is 17pt; the hero is 44–110pt. NRC 72pt italic "2.02", Weather ~96pt thin, Strava ~110pt pace, Cash App ~52pt. Check: squint, and exactly one number survives. ([NRC summary](https://mobbin.com/screens/fdd8734e-60a2-4e86-a070-6744a05e4a7d?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Weather](https://mobbin.com/screens/f7e0b42a-b5ea-4e48-9fb4-0ab3f04d7064?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Strava recording](https://mobbin.com/screens/f8747488-3929-468c-a75f-cb9cd86fe90c?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
2. **Hero numerals go to an extreme weight, light or heavy, never regular.** Weather and Oura use thin/light; NRC, Strava, Gentler Streak use heavy. Regular-weight large numbers look like defaults. ([Oura sleep](https://mobbin.com/screens/ded88fa6-85b6-460f-89b9-9eb71fcd2ef9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Gentler Streak](https://mobbin.com/screens/d52cd871-49fa-4ccb-b944-cb4a60ffed0d?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
3. **Units and minor currency are set at 50–65% of the number's size on the same baseline.** "1,552 steps", "$15.50", "US$1.49", "93bpm". The number reads first; the unit is still part of it. ([Health summary](https://mobbin.com/screens/e60672f4-262f-478f-9326-6a6a2262f43f?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Aave review](https://mobbin.com/screens/08197ae3-8325-4762-87d7-19d270686065?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Revolut](https://mobbin.com/screens/dad40228-042e-4bff-abf4-6c8cee4d9bcb?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
4. **All money and time is tabular figures.** Strava laps, Cash App's monospace axis, Phantom's right-aligned columns. Columns of amounts must align on the decimal. ([Strava laps](https://mobbin.com/screens/f99cb5ad-6c1e-456b-9bfc-5542dd13611a?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Cash App earnings](https://mobbin.com/screens/80bc3ee0-fc2b-47c4-91b1-d4b2c8d196ef?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
5. **Serif for sentences addressed to a person; sans for data.** Oura, 5 Minute Journal, Atoms, Notion's Serif option. Never serif for numbers in tables. ([Oura bedtime](https://mobbin.com/screens/f861b807-74b7-4bcb-a194-853f10408071?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [5 Minute Journal](https://mobbin.com/screens/0440db77-d1df-4874-891b-747ac8e987bf?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
6. **A headline can be a sentence, not a noun.** "Your steps are on track for this point in the day." / "Counting sheep?" / "Bedtime's approaching". Nouns as titles ("Steps", "Sleep") go to 13–15pt labels. ([Health highlight](https://mobbin.com/screens/ee42f048-62bf-4c45-af1c-9d4613c4398e?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
7. **Four sizes do almost everything: 34 / 22 / 17 / 13.** Airbnb, Things, Cash App, Linear all reduce to large title, section, body, caption. Add one display size for the hero number. More sizes than that is noise. ([Airbnb details](https://mobbin.com/screens/f820bfa1-77a5-4adc-bc47-aa22ab860c1b?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Things Today](https://mobbin.com/screens/feadd020-045b-477e-b54f-d4c405995a58?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
8. **Hierarchy within a row comes from a second line in grey, not a box.** Things (title + project), Linear (ID above title), Uber checklist (title + description). Secondary line: 13pt, ~55% contrast. ([Uber safety](https://mobbin.com/screens/e93a2415-cec1-4cf2-a139-1db7911e1cb1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
9. **Tracked small caps are for metadata only and appear once per group at most.** Wallet pass labels, Weather "10-DAY FORECAST", Oura "GOOD". They label; they never headline. ([Wallet pass](https://mobbin.com/screens/fe3800b2-59af-4229-9412-115dcb51c881?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))

### Layout and composition

10. **One dominant element per screen, occupying 30–60% of the height.** A card (Wallet), a ring (Fitness), a numeral (Weather, Not Boring), a photo (Photos, Nike), a map (NRC). Everything else is subordinate. ([Fitness paused](https://mobbin.com/screens/efde5767-3eb5-492d-b6a1-427e93f0dfc9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Not Boring](https://mobbin.com/screens/673fc40a-2bcb-49ad-9603-5b6ae9fc54aa?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
11. **Group with space, not containers.** Airbnb reservation details, Phantom tokens, Things, Linear, Oura contributors: 24–32pt between groups, 8–12pt within, a single 1pt rule between major sections at most. Allow at most one container type per screen. ([Phantom home](https://mobbin.com/screens/e90f63a8-3b8a-4cb8-9649-6941f725eeb3?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Linear issues](https://mobbin.com/screens/da5b1f34-e51d-45c9-90aa-ba08e5684afa?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
12. **Imagery goes edge to edge or not at all.** Nike PDP, NRC map, Photos grid with 1pt gutters, Spotify canvas. Inset images with rounded corners inside cards read as templates. ([Nike PDP](https://mobbin.com/screens/e049b242-46ae-49ec-8559-22356499bb8e?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Photos](https://mobbin.com/screens/3d260ff3-f34a-4648-b16d-f2757e5f9858?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
13. **Section headers are the navigation.** Phantom "Tokens >", Cash App "Cash balance >", Airbnb "Show all 36 amenities" as a text button under the list. No separate "See all" pill floating right. ([Phantom watchlist](https://mobbin.com/screens/fce762f8-5072-41b8-9a33-a7cb543d0fdd?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
14. **Time is a spine.** Airbnb's day rail, Public's dated timeline, Linear's activity, Headspace's path, Uber's pickup→dropoff. When things happen in order, draw one vertical line at a fixed x (≈24pt) and hang everything on it. ([Airbnb trip](https://mobbin.com/screens/f062fe34-de67-40e2-9658-3920dfc8d890?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Public](https://mobbin.com/screens/812d3d3c-4f38-4e60-83d4-380f52f8f7dc?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
15. **Detail opens in a sheet over its context, not a new page.** Airbnb trip over map, Headspace settings over player, Linear display options, Phantom add funds, Nike quantity wheel. The user never loses where they were. ([Headspace player](https://mobbin.com/screens/fc2d5a3a-0efe-45bc-9cfb-9c5806971db9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
16. **Exactly one filled primary action per screen.** NRC START, Airbnb Reserve, Uber Confirm, Phantom Send, Strava Pause. Secondary actions are text or outline. ([NRC run](https://mobbin.com/screens/f4f49c14-69af-4d0b-ae3a-e9c187981ff9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
17. **Vary layout by screen type.** NRC alone uses hero-numeral (summary), map-dominant (run), grouped list (history), rotated numeral (landscape). Uniform stacks across every screen is the most visible AI tell. ([NRC landscape](https://mobbin.com/screens/c9eb6b69-dd81-4527-97a5-84df9ab113c5?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [NRC history](https://mobbin.com/screens/c20a7fbc-a50f-4f54-8d4f-4fec4bf84ca1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))

### Colour and material

18. **Two neutrals, one brand colour, and status colours only where status exists.** Phantom: black, grey, lavender. Uber: black, white. Wise: off-white, ink, lime. NRC: white, black, orange START. If a colour appears, it must mean something you can name. ([Phantom home](https://mobbin.com/screens/e90f63a8-3b8a-4cb8-9649-6941f725eeb3?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Uber safety check-ins](https://mobbin.com/screens/f850dfe4-1570-485d-b97c-e3d45ea1b7f9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
19. **Colour goes on the label or glyph, not the surface.** Health colours the category label; Fitness colours the value; Things colours one heading glyph. Backgrounds stay neutral. ([Health summary](https://mobbin.com/screens/e60672f4-262f-478f-9326-6a6a2262f43f?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
20. **Material and imagery carry mood; UI chrome stays plain.** Weather's sky, Oura's night photo, Opal's LCD, Headspace's hills, Health's paper-cut illustration. One rich layer, everything on top is flat. ([Oura bedtime](https://mobbin.com/screens/f861b807-74b7-4bcb-a194-853f10408071?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Opal timer](https://mobbin.com/screens/ef91eca7-9f2b-4980-b222-7a5ab0249cd9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Health articles](https://mobbin.com/screens/f0eab1e1-765e-449c-82c5-8071c57d65cf?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
21. **Warm off-white beats system grey for emotional content.** Airbnb Originals, 5 Minute Journal, Headspace use cream/paper (#F3F1EC-ish). Apple Health's grouped F2F2F7 reads clinical. ([Airbnb Originals](https://mobbin.com/screens/de29503a-6712-450b-a5d9-aaf2c15bc7d5?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
22. **Severity is one solid block, once.** Phantom's red "Do not share" block; everything else on the screen stays calm. Never tint whole screens red. ([Phantom recovery](https://mobbin.com/screens/dc80004b-dc7a-4ca2-b8c9-5dbe844a3ce0?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))

### Iconography

23. **Icons only where they encode state or a category; labels everywhere else.** Linear's status glyphs, Uber's checklist circles, Health's category glyph. Airbnb uses icons in amenity rows but at 24pt line weight with no background. No icon-in-tinted-square anywhere in the top apps' core screens (Apple Wallet's sharing screen is the exception, and it is the weakest screen studied). ([Airbnb amenities](https://mobbin.com/screens/dd7c124f-a377-4596-9cd5-206e575c93b1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Wallet sharing](https://mobbin.com/screens/f7979e06-72e6-4397-b678-335782e44550?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
24. **Status glyphs encode by shape, not only colour.** Dotted / empty / half / filled (Linear); hollow / check (Uber); ring-with-dot (Public). Must survive greyscale and colour-blindness. ([Linear](https://mobbin.com/screens/da5b1f34-e51d-45c9-90aa-ba08e5684afa?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
25. **One custom object beats twenty stock icons.** Airbnb's golden feather and doors, Fitness's metal badges, Phantom's ghost, Gentler Streak's blob. Commission one signature object and use stock glyphs (SF Symbols, regular weight, 17–20pt) for the rest. ([Fitness award](https://mobbin.com/screens/ef801eab-0b55-4042-8763-0f980714b094?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))

### Interaction and motion

26. **Confirmation sheets morph into their result.** Airbnb withdraw: the same sheet goes from "Are you sure?" to a green check and "Your request was withdrawn". No dismiss-then-toast. ([Airbnb withdraw flow](https://mobbin.com/flows/3d514dcf-ac69-4d69-b6cf-99824c345abf?tab=screens&utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
27. **State change is shown by where the item lives.** Phantom moves a send from "Pending" to a dated group; Things collects completed to-dos at the bottom; NRC adds the run to the month. Motion = the row travelling. ([Phantom send flow](https://mobbin.com/flows/3316db6f-f0a1-4c33-b8a3-c6e3facb6ca5?tab=screens&utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
28. **The list item becomes its own editor.** Things expands a row into a card in place with a dimmed list behind. ([Things expanded](https://mobbin.com/screens/fd763141-17b8-4879-91ba-0cf983a4c434?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
29. **Verdicts arrive from one consistent place.** Duolingo's bottom panel (green correct / pink incorrect), Linear's bottom toast, Spotify's "Added to..." bar. Pick one location for all feedback. ([Duolingo flow](https://mobbin.com/flows/c199f9a9-7a91-4795-8ba5-5a3c24847009?tab=screens&utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
30. **New things arrive with a soft wash, not an interruption.** Things' yellow highlight on new to-dos. ([Things new to-do](https://mobbin.com/screens/e90634cd-7e0b-4852-9fc6-f57a017276b6?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))

### Serious moments

31. **Explain absence and say when it will end.** "Your ring is currently paused. Resuming September 26." / "No Readiness Score — yet. You'll see your score as soon as..." / "You'll receive a response within 24 hours." Every empty or waiting state names its end condition. ([Fitness paused](https://mobbin.com/screens/efde5767-3eb5-492d-b6a1-427e93f0dfc9?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Oura no score](https://mobbin.com/screens/f2b123f2-bf28-4fc4-83b7-b4d4a7f91ab1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Airbnb pending](https://mobbin.com/screens/eba2815a-8ded-4352-a19c-f0da3352df29?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
32. **Show the money before the irreversible button.** Airbnb shows "You've paid / Your refund" and every line item before "Cancel Reservation". ([Airbnb cancel flow](https://mobbin.com/flows/1fc3307f-6975-43c7-a067-5b35865f3dbd?tab=screens&utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
33. **Say what an action will not do, and that it can be changed.** Wallet's delete-order alert; Instagram's "If you change your mind, you can..." ([Wallet delete](https://mobbin.com/screens/cf1c45dc-b82e-42fc-a6a9-b4543b2cff77?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Instagram memorialize](https://mobbin.com/screens/6f095e61-866e-4958-9fc0-ba741f11c6fa?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
34. **Keep a permanent, quiet way out to a human.** How We Feel's crisis line sits at 13pt at the bottom of every reflection; Airbnb's "Get support anytime" closes every reservation. Never a floating chat bubble. ([How We Feel](https://mobbin.com/screens/6eb1a996-a775-4313-b097-8307ee3b06fd?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
35. **Celebrate with restraint proportional to the stakes.** Wallet "Done" with one check; Fitness metal badge; Duolingo's explosions are the counter-example. For grief, completion = a quiet check and a sentence. ([Wallet card added](https://mobbin.com/screens/f6094101-de0a-445d-bb32-19b0f938bdc3?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))

### Data display

36. **Compare against a meaningful baseline, drawn in grey.** Health "Today vs Average", Gentler Streak "vs. typical Wednesday", Opal "You vs Average", Weather ranges on a shared scale. The current value takes the colour; the baseline is grey. ([Health highlight](https://mobbin.com/screens/ee42f048-62bf-4c45-af1c-9d4613c4398e?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Gentler Streak steps](https://mobbin.com/screens/fafd08b1-1bd3-4395-add9-f9e9f59bdbba?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
37. **Prefer the simplest chart that answers one question.** Oura's sleep as one line with gaps; Oura contributors as 2pt bars; Strava zones as horizontal bars. No pies, no 3D, no legends in boxes (Health uses inline ● ◆ keys). ([Oura home](https://mobbin.com/screens/f5819b11-eeef-42b8-bf87-8f724b4cbef1?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp), [Health BP](https://mobbin.com/screens/f6471b67-8921-4d71-826b-476849a1ec61?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))
38. **No data is "–", never "0".** Bevel "–%", Fitness "-/-CAL/DAY". A zero is a fact; a dash is honest absence. ([Bevel empty](https://mobbin.com/screens/7d6cdcff-945b-47f6-a22f-0d9fca59c4a4?utm_source=claude-code&utm_medium=ai-assistant&utm_source_platform=mcp))

---

## 4. What this means for Last Things

The product has six jobs: show the parent's accounts, stop or notify regular payments, release money for the funeral, track probate, collect documents, and connect to a person. The person using it is tired, grieving, often doing this at night, and frightened of getting something wrong. The lessons above that matter most for that person: **one thing per screen (10), explain every absence with an end date (31), show the money before any irreversible step (32), time as a spine (14), and a permanent quiet way to a human (34).**

Three directions follow. Each is built from the cross-category lessons, not from banking apps.

### Direction A: "The Ledger" (editorial, paper, serif)

*Built from: Oura's serif voice, Airbnb's containerless details, Things' lists, NRC's single-numeral hero, 5 Minute Journal's paper.*

- **Feel.** A well-made letter from a family solicitor, in an app. Warm, typographic, calm.
- **Type scale.** Display serif (Newsreader or Source Serif 4 Display; commercial: Tiempos Headline) for sentences only: 32/36 light for the screen sentence ("Here's what Mum had with us."), 22/28 for section sentences. Sans (Inter Display or SF Pro) for everything else: 17/22 body, 13/18 secondary at 55% ink, 11/14 tracked caps (+6%) for metadata once per group. Money in the sans at 56/56 light with tabular figures; pence at 60% on the same baseline ("£4,212<small>.80</small>").
- **Palette (one meaning each).**
  - Paper `#F5F2EB`: the surface. Never white cards on it.
  - Ink `#1C1B18`: all text and the single filled button.
  - Graphite `#8A8578`: secondary text, baselines in charts, "waiting on someone else".
  - Moss `#3F5E45`: done or stopped. Used on a check glyph or a strike-through, never as a fill.
  - Ochre `#B4772A`: needs you. Maximum one ochre item visible at a time.
  - No red. Errors are written in ink with an ochre mark; grief doesn't need alarm colours.
- **Layout rule.** No cards. Sections are separated by 32pt and a 0.5pt graphite rule. Every screen has one dominant element (a sentence, a number, or a timeline) in the top 40% and a list below it. Detail opens as a paper sheet over the list.
- **Signature interaction: the strike.** In "Payments still going out", swipe a direct debit right: a 1.5pt moss line draws across the payee name and amount (220ms ease-out, light haptic at the end), the row slides into a "Stopped" group below, and the running total at the top ("£184 a month still going out") counts down with tabular digits. This is principle 27 (state by place) and Things' completion, translated into a ledger mark that people already understand from paper.
- **Probate tracker.** A vertical spine at x=24 (principle 14). Dates in 13pt graphite above each step; done = moss check, current = ink ring with a dot, future = graphite ring. The current step gets the serif sentence and its end condition: "We're waiting for the Probate Registry. They usually reply in 8 to 12 weeks."
- **Emotional handling.** The parent is named, in serif, at the top of home ("Margaret Okafor, 1948–2026"), small, like the head of a letter, not a memorial banner. Empty states follow Oura: "No documents yet. When you add the death certificate, we can release up to £5,000 for the funeral." A permanent 13pt line at the foot of every screen: "Talk to Ade, your bereavement specialist" (principle 34).
- **Risk.** Can drift into "luxury stationery". Keep the serif to one sentence per screen.

### Direction B: "Night Shift" (dark, luminous, one warm light)

*Built from: Apple Fitness on black, Oura's night mode, Opal's materials, Phantom's containerless dark lists, Weather's thin numerals.*

- **Feel.** A quiet room at 2am with one lamp on. Designed for the hours when people actually do this.
- **Type scale.** One family (SF Pro / Inter Display). Hero money at 64/64 *thin*, white at 92%; titles 28/34 semibold; body 17/22 at 80% white; secondary 13/18 at 50%. No serif.
- **Palette.**
  - Night `#0D0E0D`: surface.
  - Soft white `#EDEBE6` at 92/80/50%: text levels.
  - Lamp `#E9B872`: the next thing to do. Only one element on screen glows lamp-coloured.
  - Sage `#7FA88A`: settled (stopped, released, received).
  - Mist `#5B6168`: waiting on others.
- **Layout rule.** Pure black, no cards; lists set like Phantom (avatar/glyph, name, right-aligned amount). The dominant element is a single luminous object.
- **Signature interaction: the probate ring.** Borrowed from Fitness's paused ring: one 220pt ring on home, segmented into the probate stages. Completed segments are sage; the current one is a slow lamp-coloured shimmer (4s loop, disabled with Reduce Motion). Inside the ring, in words: "Waiting for the grant of probate. Usually 8–12 weeks. Week 3." Tapping it opens the spine as a sheet.
- **Emotional handling.** Dark reduces glare and visual noise when someone is exhausted. The lamp colour is warm, never alert-red. Copy is short and present tense.
- **Risk.** Dark interfaces can read as funereal or as a crypto product. Must have a matching light mode, and imagery (if any) must be soft, not cinematic.

### Direction C: "The Folder" (physical objects, Wallet-style)

*Built from: Apple Wallet's passes, Airbnb's 3D objects and door illustrations, Opal's LCD, Fitness's metal badges, Wallet's ticket typesetting.*

- **Feel.** Sorting a parent's paperwork on the kitchen table: each account and document is a tangible object.
- **Type scale.** SF Pro Rounded is too soft; use SF Pro / Inter. Pass-style typesetting: 9/11 tracked caps labels above 28/32 light values. Body 17/22. Titles 34/41 bold.
- **Palette.**
  - Linen `#F2F0EA`: surface.
  - Ink `#191917`: text.
  - Institution colours (each bank's own, desaturated 20%): only on that account's card face, so cards are recognisable at a glance.
  - Forest `#2F5D50`: the app's own actions.
  - Stamp red `#A8432F`: used only for the single "Closed" stamp mark on a finished account.
- **Layout rule.** One stack of objects per screen (accounts, documents), Wallet-style, with the selected one lifted to full width; everything else is a plain list beneath.
- **Signature interaction: filing.** Upload the death certificate and it appears as a paper object that slides into a folder at the top of the screen; the folder tab updates "3 of 5 documents". Closing an account stamps it "Closed" with a soft rotation and a medium haptic.
- **Emotional handling.** Physical metaphors make an abstract bureaucracy feel finite and countable. The death certificate gets one dignified treatment: plain, centred, never decorated.
- **Risk.** Skeuomorphism can tip into gimmick, and a "stamp" on a dead parent's account may feel flippant. Would need testing with bereaved users.

### Recommendation: Direction A, "The Ledger", with two borrowings

A is the one that most clearly does *not* look AI-generated: a serif-led, containerless, paper-toned interface with a single ledger-strike interaction is specific, ownable, and rare in banking. It also suits the emotional register best: it reads as careful and human without being sombre. It directly applies the strongest principles (1, 5, 6, 11, 14, 27, 31, 32, 34).

Borrow from the others:
1. **From B: a true dark mode built on B's palette** (Night/Soft white/Lamp), because much of this work happens late at night. Moss and ochre map to sage and lamp.
2. **From C: exactly one physical object, the death certificate.** It is the key that unlocks everything (funeral release, account access). Give it Wallet-pass typesetting and a single "filed" animation. Everything else stays typographic.

**Five rules to hold the line while building A:**
1. One serif sentence per screen, maximum.
2. No containers except sheets. If it needs a box, it needs to be a sheet.
3. One ochre item visible at a time.
4. Every waiting state names who we're waiting for and roughly how long.
5. Before any irreversible step, show the amount, where it goes, and what it will not do.

---

## 5. Reference images (`refs-best/`)

30 images, downloaded from Mobbin at full resolution (1206×2742 webp).

| File | Shows | Principles |
|---|---|---|
| `aave-family-review-sheet-arriving-today.webp` | Amount + "Arriving Today" as the whole confirm | 1, 3, 32 |
| `airbnb-reservation-details-no-containers.webp` | Label/value sections separated by space | 7, 11 |
| `airbnb-trip-sheet-day-timeline.webp` | Day rail over a map sheet | 14, 15 |
| `airbnb-withdraw-sheet-their-local-time.webp` | "Are you sure?" with human context | 26, 33 |
| `apple-fitness-ring-paused-state.webp` | State written inside the empty ring | 10, 31 |
| `apple-health-articles-editorial-illustration.webp` | Commissioned illustration | 20, 25 |
| `apple-health-steps-highlight-chart.webp` | Sentence headline, today vs average | 6, 36 |
| `apple-health-summary-pinned-cards.webp` | Coloured label, big number, grey unit | 3, 19 |
| `apple-wallet-apple-card-balance-tiles.webp` | Card as hero, balance tiles | 10 |
| `apple-weather-hero-numeral-material.webp` | Thin hero numeral, material modules | 1, 2, 20 |
| `cash-app-cash-balance-plain-sections.webp` | Plain sections, one setting capsule | 11, 13 |
| `gentler-streak-activity-numbers-units.webp` | Value + unit as one object | 3 |
| `headspace-essentials-progress-path.webp` | Done/current/next as a path | 14 |
| `how-we-feel-reflect-crisis-line.webp` | Permanent quiet crisis line | 34 |
| `linear-issue-activity-timeline.webp` | Activity spine, timestamps | 14 |
| `linear-my-issues-status-glyphs.webp` | Shape-coded status | 23, 24 |
| `nike-pdp-editorial-fullbleed.webp` | Full-bleed image → headline → two lines | 12, 17 |
| `nike-run-club-activity-month-grouping.webp` | Group header that carries a summary | 13 |
| `nike-run-club-run-summary-italic-numeral.webp` | Italic hero numeral, borderless stats grid | 1, 2 |
| `notboring-weather-giant-numeral.webp` | Extreme single dominant element | 10 |
| `opal-rolling-years-numeral.webp` | Numeral reveal with faded neighbours | 1 |
| `opal-timer-lcd-material.webp` | Physical material for an abstract quantity | 20, 25 |
| `oura-bedtime-photographic-serif.webp` | Time-of-day mood, serif headline | 5, 20 |
| `oura-no-score-yet-empty-state.webp` | "— yet." empty state | 31, 38 |
| `oura-sleep-score-serif-headline.webp` | Serif sentence + light numeral + 2pt bars | 2, 5, 37 |
| `phantom-home-balance-dark.webp` | Containerless dark list, one brand colour | 11, 18 |
| `public-deposit-dated-timeline.webp` | Dated step timeline (probate model) | 14, 24 |
| `strava-recording-giant-tabular-numerals.webp` | Three numerals, three sizes | 1, 4 |
| `things3-today-list-no-containers.webp` | Borderless list, grey context lines | 8, 11 |
| `uber-safety-checkup-checklist.webp` | Hollow/checked checklist rows | 24 |
