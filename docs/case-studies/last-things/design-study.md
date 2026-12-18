# Last Things: craft study of top-rated iOS apps

A study of how well-rated, well-designed iOS apps are actually put together, so that the Last Things screens look like a shipped UK bank app and not like generated UI. I reviewed about 160 screens on Mobbin from 40 apps, looking at the images themselves. The table below lists the benchmarks I chose on purpose (16 of them had usable screens); the rest came back from pattern searches (Lloyds, Zopa, Marcus, Alan, Bumble, Plum, Neo, foodpanda, Waymo and others).

**How the measurements were taken.** Mobbin's full-size images are 1179–1206 px wide, which is a 393–402 pt device at @3x. Point values below were read off those images and divided by 3. Treat them as accurate to about ±1 pt. Where I write "~", the value is a visual estimate (for example a corner radius).

**Limits.** Flighty, Arc Search, Lasso and Calm returned no iOS screens on Mobbin, and Emma's subscription screens were not indexed either, so none of them are cited. Kroo only showed up in rating data. Mercury, Robinhood and Monarch came back with few relevant screens.

Reference images are in [`refs/`](./refs). The Mobbin links below are the canonical pages for each screen.

---

## 1. Apps studied

Ratings come from the Apple iTunes Search API on 13 Dec 2026. GB storefront unless marked (US).

| App | Rating | Ratings | Why it's in the set |
|---|---|---|---|
| Monzo | 4.86 | 378k | The best-known UK challenger bank. It has a real "Subscriptions & Direct Debits" list and good security messaging. |
| Starling | 4.87 | 640k | A UK bank whose tone is closest to "grown-up". Its account-closed and space screens are good examples. |
| Revolut | 4.86 | 1.12M | The most-rated finance app in the UK. Useful for its subscription detail and "Block future payments". |
| Chase UK | 4.90 | 293k | The highest-rated UK bank in this set. Plain, calm, uses blue. |
| Wise | 4.79 | 172k | Flat white lists with no cards, very disciplined type, and Direct Debit flows. |
| Kroo | 4.82 | 28k | UK benchmark for ratings only. No relevant Mobbin screens. |
| Lloyds | 4.82 | 2.8M | Shows how a high-street UK bank handles serious moments: deleting a Direct Debit, ID capture. |
| Zopa | 4.85 | 74k | A UK bank. Its freeze-card sheet is the best consequence copy in the study. |
| Emma | 4.65 | 28k | Considered for subscriptions, but no usable screens on Mobbin. |
| Apple Wallet / Apple Card | system app | n/a | iOS's native finance grammar: grouped lists, footnotes, destructive actions as text. |
| Cash App | 4.79 (US) | 8.9M | Big balance type, monospace legal text, sections with no separators. |
| Copilot Money | 4.75 (US) | 31k | Celebrated craft in personal finance. Recurring payments described as a sentence. |
| Monarch | 4.89 (US) | 123k | Warm off-white, serif wordmark, recurring list per day. |
| Robinhood | 4.31 (US) | 4.9M | Searched for, but returned no relevant screens. Wealthfront and Public came back in its place. |
| Mercury | 4.88 (US) | 14k | The most restrained banking UI: tiny status tags, raised cents, no cards. |
| Things 3 | 4.82 (US) | 28k | Apple Design Award winner. Lists with no dividers and quiet headings. |
| Airbnb | 4.75 (US) | 704k | Detail pages that read like documents: label/value pairs, no cards. |
| Headspace | 4.84 (US) | 974k | Calm language and step checklists that say how long each step takes. |
| Linear | 4.84 (US) | 2.5k | Density, an activity timeline, one accent colour. |

Patterns from other apps used as evidence: Bumble, Alan, Plum and Marcus (status timelines); foodpanda, Waymo and Cash App (chat with a person); Neo, Wealthsimple and Zing (serious messages); Nutmeg (the only "what to do when someone dies" screen on Mobbin).

---

## 2. References by pattern

### 2.1 Home / the dead person's accounts

- [Wise home](https://mobbin.com/screens/f1c8f9a2-3a9c-48ff-8e2c-51c0d8b03850) (`refs/wise-home-transactions.jpg`). Pure white background. "Transactions" is a 22 pt bold section title with an underlined "See all" on the right, not a button. Rows have no separators. The leading icon is a 40 pt circle: a merchant logo when there is one, otherwise an outlined glyph. **Steal:** the white page with no card behind the list, and "See all" as an underlined text link.
- [Mercury home](https://mobbin.com/screens/ebc012c3-f9d6-4e09-b84c-013ba91da31b). Sections are split by full-width hairlines and generous space, never cards. Section titles are 20 pt regular with a chevron ("Transactions ›"). Status shows as a tiny grey "Pending" tag (radius 4, 11 pt). Amounts use raised small cents (`$1,001.00` with the `.00` smaller and raised). **Steal:** regular-weight section titles, raised pence, and 11 pt tags instead of pills.
- [Starling space](https://mobbin.com/screens/f663a337-b3ca-4b8a-956e-989f713e72b3) (`refs/starling-space-transactions.jpg`). The date header "Wednesday 15 July" is 13 pt grey on the left, and **that day's net total** sits on the right. White blocks have a small radius (~8). Meta lines use a middot: "8:54 am · Saving". **Steal:** the per-day total, the middot meta line and the small radius.
- [Apple Card balance details](https://mobbin.com/screens/88caae53-8c0f-4247-b60e-1a5a0646b0ad) (`refs/apple-card-balance-details.jpg`). Large title 34 bold. Key/value rows are about 44 pt with the value in secondary grey. A 13 pt footnote sits directly under the group ("New spending will also include any pending transactions."). **Steal:** a footnote under the group instead of an info card.
- [Monzo transactions](https://mobbin.com/screens/f73d6e1d-2d32-4ea6-849f-9ab19d2a7f9f). Debits have **no minus sign and no colour**; only credits get a green "+". Pence is smaller than pounds. **Steal:** this exact sign and colour rule.
- [Cash App home](https://mobbin.com/screens/fad7dfb6-293e-44ed-805c-0078f8dd4afd). "Cash balance" is a 15 pt semibold label, the figure is about 44 pt bold with tight tracking, and the two actions are equal-width secondary buttons. The balance is the only big thing on the page.

### 2.2 List of regular payments (Direct Debits, standing orders, card subscriptions)

- [Monzo Subscriptions & Direct Debits](https://mobbin.com/screens/3feb7d59-56c4-4d9a-a24e-372d32ae64e8) (`refs/monzo-direct-debits.jpg`). Rows are **56 pt**. The merchant logo is 32 pt with radius 8. The title is 17 pt regular and the subtitle is 14 pt grey "Monthly on 20th". The amount is about 22 pt with pence at 15 pt, and the original currency sits under it in 14 pt grey. Separators are inset to the text column (80 pt from the screen edge) and stop at the chevron. **Steal:** the row anatomy and the "Monthly on 20th" wording.
- [Revolut subscription detail](https://mobbin.com/screens/f4e3b120-5492-4171-97c6-be853b4b899d) (`refs/revolut-subscription-detail.jpg`). A stopped payment's amount is **struck through** at 28 pt bold. "Block future payments" is a secondary action with a ⊘ glyph. The status block "Kraken is inactive / Contact Kraken to reactivate your plan" uses a red icon only, with no red background. "Get help" is the last row. **Steal:** strikethrough for a stopped payment, and a status shown by a coloured icon rather than a coloured box.
- [Monarch recurring for a day](https://mobbin.com/screens/f4033636-5d77-4b6d-95af-90817a3cd8a5). The sheet title is small caps ("JULY 9, 2025"). Rows are 64 pt with a sub line "Every 4 weeks" and a right-hand "Today" under the amount. **Steal:** the right-hand second line carries *when*, the left-hand second line carries *how often*.
- [Wise Direct Debit setup](https://mobbin.com/screens/e75ba2cf-5d85-48fd-bc5f-80c6302d242c) (`refs/wise-direct-debit-setup.jpg`). The question is a 28 pt bold title. The group label "Account details that support Direct Debits" is 13 pt grey above a full hairline. Rows have no separators. **The unavailable group is shown at about 40% opacity, not hidden.** **Steal:** grouping by state ("We can stop these" / "You'll need to contact these").
- [Wealthfront activity](https://mobbin.com/screens/3815bccb-864b-4bdc-b4e5-a057e2f2ac5c). No icons at all: title 15 semibold, date 13 grey, amount on the right. This is proof that rows don't need a leading glyph.

### 2.3 Manage / stop a payment

- [Marcus cancel recurring](https://mobbin.com/screens/10b24ed7-2ff1-4562-9fb8-92ec50b0c58c) (`refs/marcus-cancel-recurring.jpg`). The sheet title is the question itself ("Are you sure you want to cancel your recurring transfer?"). Below it is a full **receipt** of what will stop (Amount, Name, Effective date, Frequency, From, To) in 56 pt rows with full-width hairlines. Then one filled button and an underlined text link "No, take me back". **Steal:** show the full receipt before the action, and make the way out a text link.
- [Zopa freeze card](https://mobbin.com/screens/4b45e21d-cb1e-4d1e-8bf5-a16f24c3d5fb) (`refs/zopa-freeze-card.jpg`). Consequences are bulleted, and one bullet says exactly what *won't* change: "Direct Debits will still be processed as they're linked to your account." The primary button is very dark green with radius ~8, not a pill, and Cancel is an outline button. **Steal:** a consequences list that includes what stays the same.
- [Lloyds delete Direct Debit](https://mobbin.com/screens/be1d4ab6-56a2-4b73-b38a-d3adff4a5cef). Titled "Before you delete your Direct Debit". It includes timing ("If your Direct Debit payment is due in the next 2 days, it may still leave your account") and a human line about money worries. **Steal** the timing caveat. **Avoid** the centred bullets and the two equal-weight buttons.
- [Monzo edit payment](https://mobbin.com/screens/a1ce648a-5c4c-4acf-aff0-17a8dd93b57e) (`refs/monzo-edit-payment.jpg`). A 34 pt amount, key/value rows with the editable value in the accent colour, and one reassurance line directly above the button: "You'll be able to change or cancel this payment at any time." **Steal:** the reassurance line sits right next to the action.
- [Copilot recurring detail](https://mobbin.com/screens/ef0e6179-820d-4935-9403-c5db0f44d123) (`refs/copilot-recurring-detail.jpg`). The rule is written as a sentence with underlined editable tokens ("from $2 to $7 on any day of the month"). "Expected around Sep 18th". Rename / Edit / Delete float as text actions. **Steal:** describe a payment in a plain sentence ("Thames Water takes about £42 on the 3rd of each month").
- [Monzo payment cancelled](https://mobbin.com/flows/a37ea54f-6f3f-45e7-9544-1c98329d317f). For contrast: a 3D tick illustration, a 28 pt bold headline and two pills. That celebratory tone is right for Monzo and wrong for us.

### 2.4 Upload a document (death certificate, will, grant of probate)

- [Lloyds ID photo](https://mobbin.com/screens/8c68fd6e-e333-4626-9899-c996c2d1e0f8) (`refs/lloyds-id-photo.jpg`). One 48 pt line glyph, a 22 pt bold title, then a 2-item checklist ("Find a well-lit area") in a white block on light grey. The button is black, full width, radius ~8 and **not a pill**. Under it is an underlined text link: "I don't have my ID with me". **Steal:** the "I don't have it yet" way out, which matters a lot in bereavement.
- [Stake government ID](https://mobbin.com/screens/3b0a86f7-845e-4077-9d98-753ab7ed1dc0). "Please upload the following:" is followed by flat rows of grey text with a trailing (+) and full hairlines. Nothing else on the page. **Steal:** the required documents as a plain list where each row fills in when its document arrives.
- [Alan claim](https://mobbin.com/screens/751decaa-80b3-4dfd-bb78-4f39c3718578) (`refs/alan-claim-timeline.jpg`). Uploaded documents appear **inside the timeline step** they belong to, each with a 40 pt thumbnail and "Today at 11:03". "+ Add a document" is a text action. **Steal:** documents live in the status view, not on a separate screen.
- [Acorns proof of address](https://mobbin.com/screens/076500c4-1422-4749-8b72-db378523c63f). "Double-check that your name and billing address are clearly visible before submitting" plus a "What documents should I upload?" link.

### 2.5 Status tracker (probate, funeral money release)

- [Bumble report status](https://mobbin.com/screens/09426d05-9e3c-4a74-b206-da7d04e07ba4) (`refs/bumble-report-timeline.jpg`). **Entirely monochrome.** A 2 pt black rail. Done steps are filled black 20 pt tick discs with a 17 pt semibold title and "Today" in 13 pt grey above it. **Only the current step is expanded** into body copy and ends with an expectation: "It typically takes 72 hours to review." Future steps are 13 pt grey with hollow 8 pt dots on a hairline rail. **This is the model for probate.**
- [Plum investment status](https://mobbin.com/screens/2f132d15-b48c-442c-ad83-33e78e104a53) (`refs/plum-status-timeline.jpg`). The amount is centred at the top (34 bold) with "Investment · Pending" under it. The rail is dotted. Dates sit above step titles. Every step has a first-person sentence ("We've received the money from your Barclays…"). The future step is greyed but fully written out, so the person knows what comes next.
- [Alan claim](https://mobbin.com/screens/751decaa-80b3-4dfd-bb78-4f39c3718578). "In review: Our team is reviewing your documents…" and "On average, everything is done in less than 3 days." Give an average and name the people doing the work.
- [Marcus track transfer](https://mobbin.com/screens/0d72165f-a2d5-419d-91cc-cfd62115d7c1). Three steps with **a date on every step, including future ones**, then explanatory small print.
- [Headspace therapy setup](https://mobbin.com/screens/faac6177-0fb2-432c-8154-f48c7b642a79). The current step is lifted into a warm-grey (#F5F1EC) block with radius 12 and a chevron. Each step says how long it takes: "Share what's on your mind · 3 min". **Steal:** the time cost per step for the "Tell us" checklist.
- [Coinbase account locked](https://mobbin.com/screens/77c6ec5c-7f12-422d-87f0-c7244da26246). A two-step mini timeline with "10 min" against each step, under a plain headline.

### 2.6 Talking to a person

- [foodpanda agent chat](https://mobbin.com/screens/dd8175b9-b686-4424-bffc-d5969f604f46) (`refs/foodpanda-chat-agent.jpg`). The agent has a first name ("Hi Sam, I'm Stella") and **opens with an acknowledgement before any process** ("Sorry your order never arrived"). There is a system line with a tick: "Agent received all the information you've sent." Bubbles are white with a 1 pt border, radius ~16, and "Stella · 22:24" sits *under* the bubble.
- [Waymo live support](https://mobbin.com/screens/539f65b7-9684-4c4f-8982-8123550d66f5). A thin strip reads "Connected to live support specialist". "Specialist JLo has joined the chat" is an event with an avatar. Each message is labelled with name · role · time. **Steal:** an explicit "a person has joined" moment.
- [Cash App support](https://mobbin.com/screens/4e933042-2be4-44f9-8e98-78975af1204e). The bot's text has no bubble. System events are set in monospace ("Conversation ended - Today 7:37 PM"). Suggested replies are left-aligned grey chips. The composer placeholder is "I want to…".
- [Revolut Business specialist](https://mobbin.com/screens/61c9c140-7060-45e0-a7d5-77b41a8930ad). The specialist's name is in the accent colour above a wide bubble, and the message opens "This is Sachin, a support specialist…".
- Anti-reference: [N26 chat](https://mobbin.com/screens/74438482-f90c-450b-8ee5-582ec44080d5) uses a grey bubble for every message, an avatar on every message, and a bot named "Neon". It feels like a template.

### 2.7 Serious / sensitive messages

- [Starling account closed](https://mobbin.com/screens/d34c3652-e66d-4d9b-922c-d6e63a9c4c0b) (`refs/starling-account-closed.jpg`). The header is a label/value pair: "You've closed your:" then **"Personal euro account"** in bold. Each consequence has a thin ✕ glyph, a 15 pt semibold statement and a 13 pt grey reason. No illustration, no red. **The closest tonal match to Last Things.**
- [Neo account closed](https://mobbin.com/screens/beff2df2-4b6c-470b-a657-6d7603ab7ca5). "Your Neo Savings account is closed" (24 bold, left). One line says what you can't do. "You'll still be able to:" introduces two lines of what you can. One black button, "OK, got it". **Steal:** "You can still…" immediately after the bad news.
- [Monzo call status](https://mobbin.com/screens/a0a06b80-d459-48bb-9a57-cd523c95c2a6) (`refs/monzo-call-status.jpg`). "We're not calling you / If someone is telling you they're from Monzo, hang up now" with "Last updated: Now". Bereaved people are targeted by scams, so we need this exact pattern.
- [Apple Wallet pass](https://mobbin.com/screens/f3ce79fa-8661-4833-a601-04c40cc95ef5) (`refs/apple-wallet-remove-pass.jpg`). The destructive action is **red text in a row of its own group** ("Remove Pass"), not a red button.
- [Wealthsimple close account](https://mobbin.com/screens/afb7e75f-45e7-4a6e-8b8e-9dd176bfd738). "Closing an account is permanent." followed by "Before you can close the account, make sure you:" and a checklist. The destructive button is pale red with dark red text.
- [Nutmeg guide](https://mobbin.com/screens/6a7079a3-43dd-4f19-8439-869347d370aa). The only bereavement-related screen on Mobbin: long-form 17 pt copy, inline links ("book a free call"), "What to do when someone dies" under related articles, and a "Still need help? Contact us" footer.
- Anti-reference: [Cleo "It's a wrap"](https://mobbin.com/screens/fed77c3e-e658-46fe-bc50-f288a0df1a03) uses a photo of a "CLOSED" sign and a jokey headline. It's fine for Cleo and unthinkable for us.

### 2.8 Lists, settings, checklists (supporting)

- [Things 3 project](https://mobbin.com/screens/ff5ef47a-ab1f-4138-812c-f0169388180c) (`refs/things3-project.jpg`). Rows are about 36 pt with **no separators**. Headings are 17 pt bold in the accent colour with a full rule underneath. The checkbox is a 14 pt square with radius 3. "14 days left" is inline grey and "today" is red with a flag. "Hide later items" is a text action.
- [Airbnb reservation details](https://mobbin.com/screens/f820bfa1-77a5-4adc-bc47-aa22ab860c1b) (`refs/airbnb-reservation-details.jpg`). A document layout: 15 semibold label over 15 regular value, 24 pt between pairs, an underlined "Read more", action rows with an 18 pt line icon and chevron, and **one** full-width rule between sections. No cards anywhere.
- [Cash App performance](https://mobbin.com/screens/f35721f1-7e45-42a5-b3c5-df575029687a). Section titles "Total / In / Out" at 22 bold, label left and value right, no row separators, a rule between sections, and the legal footnote in **monospace**.
- [Chase UK onboarding question](https://mobbin.com/screens/e540a2a8-abe0-46fe-8d61-e05a01c7f7ed). A 24 bold question with a 16 grey helper. Flat 52 pt rows with full hairlines and a square checkbox on the right. "Why do we ask this?" is an icon plus a text link.
- [Monzo scheduled pot](https://mobbin.com/screens/5f2ede3a-f25e-4725-94e5-0b56decb338c). Uppercase 12 pt grey group labels ("DIRECT DEBITS AND STANDING ORDERS") with helper text under the group.

---

## 3. Craft rules

1. **Page background is pure white (#FFFFFF) or one barely tinted off-white. Not grey with white cards on top.** Wise, Mercury, Airbnb, Cash App detail pages and Things are flat white. Monzo (#EEF3EF mint) and Monarch (#F5F3F0 warm) use a *tinted* off-white that is part of the brand. [Wise](https://mobbin.com/screens/f1c8f9a2-3a9c-48ff-8e2c-51c0d8b03850), [Airbnb](https://mobbin.com/screens/f820bfa1-77a5-4adc-bc47-aa22ab860c1b), [Monarch](https://mobbin.com/screens/fe000d23-c8dd-412a-984b-81f9cb99048d)
2. **Use at most one level of containment.** Either a white page with rules (Wise, Mercury, Airbnb) or a tinted page with one level of white groups (Monzo, Apple). Never a card inside a card, and never a grey panel inside a white card. [Mercury](https://mobbin.com/screens/ebc012c3-f9d6-4e09-b84c-013ba91da31b), [Apple Card](https://mobbin.com/screens/88caae53-8c0f-4247-b60e-1a5a0646b0ad)
3. **Page margin is 16 pt** on all the banks (Monzo, Starling, Apple, Revolut). Airbnb uses 24 pt for document pages. Pick one and never vary it per screen. [Monzo DDs](https://mobbin.com/screens/3feb7d59-56c4-4d9a-a24e-372d32ae64e8)
4. **Payment rows are 56 pt with a 32 pt logo, or 64 pt with a 40 pt logo.** Text-only rows are 44–52 pt. [Monzo DDs](https://mobbin.com/screens/3feb7d59-56c4-4d9a-a24e-372d32ae64e8), [Wise](https://mobbin.com/screens/e75ba2cf-5d85-48fd-bc5f-80c6302d242c), [Monarch](https://mobbin.com/screens/f4033636-5d77-4b6d-95af-90817a3cd8a5)
5. **Separators are 0.5 pt (1 px @2x/@3x) and inset to the text column** (logo + 16 pt gap, about 64–80 pt from the edge). They end at the trailing edge and never run under the logo. Some apps use no separators at all: Wise rows, Things and Linear. [Monzo DDs](https://mobbin.com/screens/3feb7d59-56c4-4d9a-a24e-372d32ae64e8), [Things](https://mobbin.com/screens/ff5ef47a-ab1f-4138-812c-f0169388180c)
6. **Full-width rules mark sections, not rows.** One rule between "Reservation details" and "Getting there", with 24–32 pt of space either side. [Airbnb](https://mobbin.com/screens/f820bfa1-77a5-4adc-bc47-aa22ab860c1b), [Cash App](https://mobbin.com/screens/f35721f1-7e45-42a5-b3c5-df575029687a)
7. **Row text has two lines: 17 pt regular title and 13–14 pt secondary-grey subtitle.** The title is *regular*, not semibold. Semibold is for labels in key/value pairs. [Monzo DDs](https://mobbin.com/screens/3feb7d59-56c4-4d9a-a24e-372d32ae64e8), [Things today](https://mobbin.com/screens/feadd020-045b-477e-b54f-d4c405995a58)
8. **The left subtitle says *how often*, the right subtitle says *when*.** "Monthly on 20th" on the left, "Today" / "Due 3 Jan" under the amount. [Monarch](https://mobbin.com/screens/f4033636-5d77-4b6d-95af-90817a3cd8a5), [Monzo](https://mobbin.com/screens/3feb7d59-56c4-4d9a-a24e-372d32ae64e8)
9. **Debits have no minus sign and no colour. Only credits get a "+" and green.** [Monzo txns](https://mobbin.com/screens/f73d6e1d-2d32-4ea6-849f-9ab19d2a7f9f), [Starling](https://mobbin.com/screens/f663a337-b3ca-4b8a-956e-989f713e72b3), [Mercury](https://mobbin.com/screens/ebc012c3-f9d6-4e09-b84c-013ba91da31b)
10. **Pence is set smaller than pounds.** List amounts are about 20–22 pt with pence at about 15 pt (Monzo). Mercury raises the cents. The currency symbol is smaller too. All figures use tabular numerals. [Monzo](https://mobbin.com/screens/3feb7d59-56c4-4d9a-a24e-372d32ae64e8), [Mercury](https://mobbin.com/screens/fff7d5a7-6c01-443f-9401-0c4903e90ec1)
11. **A stopped or failed payment keeps its amount but strikes it through. It is not removed.** [Revolut](https://mobbin.com/screens/f4e3b120-5492-4171-97c6-be853b4b899d), [Apple Card](https://mobbin.com/screens/03ea7ba3-bb2b-4dbb-ba9f-ca7cf7520598), [Mercury](https://mobbin.com/screens/ebc012c3-f9d6-4e09-b84c-013ba91da31b)
12. **One hero number per screen, 34–44 pt bold, with a 15 pt label above it.** Every other number is body size. [Cash App](https://mobbin.com/screens/fad7dfb6-293e-44ed-805c-0078f8dd4afd), [Plum](https://mobbin.com/screens/2f132d15-b48c-442c-ad83-33e78e104a53)
13. **Large titles are 28–34 pt bold and left-aligned.** Question titles ("Which account details…") are 24–28 pt bold and can run to three lines. Centred titles only appear in sheets. [Wise DD](https://mobbin.com/screens/e75ba2cf-5d85-48fd-bc5f-80c6302d242c), [Chase UK](https://mobbin.com/screens/e540a2a8-abe0-46fe-8d61-e05a01c7f7ed), [Revolut analytics](https://mobbin.com/screens/df7b1aab-511c-4959-9238-7ec8da733902)
14. **Section titles are 20–22 pt, and sometimes *regular* weight** (Mercury, Chase UK). "See all" is an underlined or accent text link, never a button. [Mercury](https://mobbin.com/screens/ebc012c3-f9d6-4e09-b84c-013ba91da31b), [Wise](https://mobbin.com/screens/f1c8f9a2-3a9c-48ff-8e2c-51c0d8b03850)
15. **Group labels are 12–13 pt grey, either sentence case on a hairline (Wise) or uppercase with about +0.5 tracking (Apple/Monzo). Choose one.** [Wise](https://mobbin.com/screens/c89141f7-4dd7-4c7b-b973-043095d47a72), [Monzo](https://mobbin.com/screens/5f2ede3a-f25e-4725-94e5-0b56decb338c)
16. **Use footnotes, not info cards.** Explanations are 13 pt grey text directly under the group they explain. [Apple billing](https://mobbin.com/screens/eb632e3e-f3ad-4d92-a359-9a9627ce9f65), [Apple Card](https://mobbin.com/screens/88caae53-8c0f-4247-b60e-1a5a0646b0ad)
17. **Radii are small and consistent.** UK banks use 8 (Starling, Zopa, Lloyds buttons). Apple uses 10–12 for groups. Monzo is the outlier at ~20. Pills appear only where the brand has chosen them (Monzo, Wise, Cash App); Lloyds, Zopa and Neo use radius-8 rectangles. [Zopa](https://mobbin.com/screens/4b45e21d-cb1e-4d1e-8bf5-a16f24c3d5fb), [Lloyds](https://mobbin.com/screens/8c68fd6e-e333-4626-9899-c996c2d1e0f8)
18. **One primary button per screen, full width, 48–52 pt, pinned above the home indicator.** The alternative is an underlined text link under it ("No, take me back", "I don't have my ID with me"), not a second filled button. [Marcus](https://mobbin.com/screens/10b24ed7-2ff1-4562-9fb8-92ec50b0c58c), [Lloyds](https://mobbin.com/screens/8c68fd6e-e333-4626-9899-c996c2d1e0f8)
19. **Destructive actions are red *text*, either a row in its own group or a text button. Red fills are almost never used.** [Apple Wallet](https://mobbin.com/screens/f3ce79fa-8661-4833-a601-04c40cc95ef5), [Neo](https://mobbin.com/screens/78166a91-2940-44bb-a75e-7e674a6572c2)
20. **Before an irreversible action, show a receipt of exactly what will change**, as key/value rows, with the question as the title. [Marcus](https://mobbin.com/screens/10b24ed7-2ff1-4562-9fb8-92ec50b0c58c)
21. **Consequence lists include what *won't* change and timing caveats.** "Direct Debits will still be processed…", "If it's due in the next 2 days, it may still leave your account." [Zopa](https://mobbin.com/screens/4b45e21d-cb1e-4d1e-8bf5-a16f24c3d5fb), [Lloyds](https://mobbin.com/screens/be1d4ab6-56a2-4b73-b38a-d3adff4a5cef)
22. **Bad news is followed straight away by "You can still…".** [Neo](https://mobbin.com/screens/beff2df2-4b6c-470b-a657-6d7603ab7ca5), [Starling](https://mobbin.com/screens/d34c3652-e66d-4d9b-922c-d6e63a9c4c0b)
23. **Serious screens have no illustration, no colour fill and no centred hero.** A left-aligned headline, thin glyphs and one dark button. [Starling](https://mobbin.com/screens/d34c3652-e66d-4d9b-922c-d6e63a9c4c0b), [Neo](https://mobbin.com/screens/beff2df2-4b6c-470b-a657-6d7603ab7ca5)
24. **Status is a coloured *icon* (12–20 pt) or a coloured word, never a coloured panel.** "Kraken is inactive" with a red (!) on a neutral block. [Revolut](https://mobbin.com/screens/f4e3b120-5492-4171-97c6-be853b4b899d), [Mercury tags](https://mobbin.com/screens/ebc012c3-f9d6-4e09-b84c-013ba91da31b)
25. **Timelines: done steps are filled discs on a solid rail, the current step is expanded with body copy, future steps are grey on a hairline rail.** Only the current step gets paragraphs. [Bumble](https://mobbin.com/screens/09426d05-9e3c-4a74-b206-da7d04e07ba4), [Plum](https://mobbin.com/screens/2f132d15-b48c-442c-ad83-33e78e104a53)
26. **Every waiting state gives an expectation in plain numbers.** "It typically takes 72 hours", "On average… less than 3 days", "Within 24 hours". [Bumble](https://mobbin.com/screens/09426d05-9e3c-4a74-b206-da7d04e07ba4), [Alan](https://mobbin.com/screens/751decaa-80b3-4dfd-bb78-4f39c3718578), [Airbnb pending](https://mobbin.com/screens/eba2815a-8ded-4352-a19c-f0da3352df29)
27. **Checklist steps say how long they take.** "· 3 min", "10 min". [Headspace](https://mobbin.com/screens/faac6177-0fb2-432c-8154-f48c7b642a79), [Coinbase](https://mobbin.com/screens/77c6ec5c-7f12-422d-87f0-c7244da26246)
28. **Logo policy: real merchant logos (or initials on a tint) for counterparties, thin line glyphs (18–24 pt, 1.5 pt stroke) for actions, nothing for plain data rows.** No icons in tinted squares on every row. [Monzo](https://mobbin.com/screens/3feb7d59-56c4-4d9a-a24e-372d32ae64e8), [Airbnb](https://mobbin.com/screens/f820bfa1-77a5-4adc-bc47-aa22ab860c1b), [Wealthfront](https://mobbin.com/screens/3815bccb-864b-4bdc-b4e5-a057e2f2ac5c)
29. **Chat with a person: a first name, a role, and a "has joined" event. The first message acknowledges the situation before asking for anything.** [Waymo](https://mobbin.com/screens/539f65b7-9684-4c4f-8982-8123550d66f5), [foodpanda](https://mobbin.com/screens/dd8175b9-b686-4424-bffc-d5969f604f46)
30. **Chat chrome is minimal: name · time under the bubble, system events as centred 13 pt grey lines, and no avatar repeated on every message.** [foodpanda](https://mobbin.com/screens/dd8175b9-b686-4424-bffc-d5969f604f46), [Cash App](https://mobbin.com/screens/4e933042-2be4-44f9-8e98-78975af1204e)
31. **Offer an "I don't have it yet" way out on every document step.** [Lloyds](https://mobbin.com/screens/8c68fd6e-e333-4626-9899-c996c2d1e0f8)
32. **Unavailable items stay visible at about 40% opacity, with a group label that says why.** [Wise DD](https://mobbin.com/screens/e75ba2cf-5d85-48fd-bc5f-80c6302d242c)
33. **Daily grouping: the date header is 13 pt grey on the left and the day total is on the right.** [Starling](https://mobbin.com/screens/f663a337-b3ca-4b8a-956e-989f713e72b3)
34. **Use one accent colour. The other colours are status only, and each status colour has one meaning** (green = money in or done, red = declined or failed). Things uses blue for headings and red only for "today". Linear's only colour is the unread dot. [Things](https://mobbin.com/screens/ff5ef47a-ab1f-4138-812c-f0169388180c), [Linear](https://mobbin.com/screens/f688fc71-2060-49c2-be67-bc6ab5e53bee)
35. **Legal and regulatory text is a distinct register:** Cash App sets it in monospace, Apple in 11–13 pt grey at the very bottom. It never sits in a card. [Cash App](https://mobbin.com/screens/f35721f1-7e45-42a5-b3c5-df575029687a), [Apple](https://mobbin.com/screens/f17b94c3-5c94-435a-9672-e7dbdca3109f)
36. **Name the thing the user owns, not the feature.** "You've closed your: **Personal euro account**", "Subscriptions & Direct Debits", "Monthly on 20th". [Starling](https://mobbin.com/screens/d34c3652-e66d-4d9b-922c-d6e63a9c4c0b)

---

## 4. AI-slop tells vs what these apps do

| Generated UI does | Shipped, top-rated apps do |
|---|---|
| Grey page (#F5F5F7) with white rounded cards for every section | White page with full-width rules between sections (Wise, Mercury, Airbnb), or one level of grouping on a *brand-tinted* page (Monzo mint) |
| Radius 16–24 on everything, pills for every button | Small radii of 8–12. Pills only as a deliberate brand trait. UK incumbents use radius-8 rectangles |
| Icon in a tinted rounded square on every row | Real merchant logos or initials. Line glyphs only on action rows. Data rows have no icon (Wealthfront) |
| Every amount the same size and weight, with "-£12.00" in red | Pence smaller than pounds, debits unsigned and uncoloured, credits "+" green, stopped payments struck through |
| Centred hero illustration and centred headline on every state | Left-aligned headline and text. No illustration at serious moments (Starling, Neo) |
| Big coloured status pills: "● Active", "● Pending" | 11 pt grey tag (Mercury), a coloured icon (Revolut), or a coloured word in the subtitle |
| Two equal buttons: "Cancel" and "Confirm" | One full-width primary, with the way out as an underlined text link ("No, take me back") |
| Destructive action as a red filled button | Red text row in its own group (Apple), or red text on a neutral button (Neo) |
| Uppercase tracked eyebrows above every heading | Sentence-case group labels in 13 pt grey (Wise), used only above groups |
| Info cards with an ⓘ icon and a blue tint | 13 pt grey footnotes under the relevant group (Apple) |
| "Seamlessly manage your payments" | "Monthly on 20th", "It typically takes 72 hours to review.", "You can still…" |
| A friendly bot with an emoji persona | A named person with a role, a "has joined" event, and an acknowledgement first |
| A progress bar with percentages for a legal process | A timeline with a date or expectation on every step, and only the current step expanded |
| Shadows on cards | No shadows. Monzo's single soft shadow is on its floating tab bar only |
| Inter at 14/16/20/24 throughout | A system or brand face with a clear 34/28/22/17/15/13 ladder, regular-weight 17 pt body, tabular numerals |
| Generic "No items" with an outline illustration | Specific empty states. Mercury even writes a line of character ("Golden flame crackles softly.") |

---

## 5. Recommended visual language for Last Things

The aim is a UK bank's app on the most careful day of its life. It should be quieter than Monzo, as plain as Starling, as typographic as Wise and Airbnb, and as systematic as Apple Wallet. The design should feel like a well-set letter from a good solicitor: white paper, black type, one ink colour.

### Type
Use SF Pro (system) for the interface. It's what Chase UK, Apple and Starling effectively read as, and Dynamic Type works for free. Optionally, set **only** the large titles and the hero amount in a restrained serif (for example Tiempos Text or Source Serif 4) to make it recognisably *this* product. Monarch's serif wordmark and Zopa's serif titles show that a serif reads as "trustworthy", not "decorative". Never use the serif for body text.

| Role | Size / line | Weight | Notes |
|---|---|---|---|
| Large title | 32/38 | Serif regular, or SF Bold | Left-aligned, one per screen |
| Question title | 26/32 | SF Semibold | May wrap to 3 lines |
| Section title | 20/25 | SF Regular | Mercury-style, chevron if tappable |
| Hero amount | 40/44 | SF Semibold, tabular | £ and pence at 60% size, raised to cap height |
| Body / row title | 17/22 | SF Regular | |
| Label (key) | 15/20 | SF Semibold | |
| Value / subtitle | 15/20 | SF Regular, secondary | |
| Footnote / group label | 13/18 | SF Regular, secondary | Sentence case |
| Legal | 12/16 | SF Mono | Cash App's register for regulatory text |
| Row amount | 17/22 | SF Regular, tabular | Pence 13 pt; debits unsigned |

### Spacing
A 4 pt base with steps of 4, 8, 12, 16, 24, 32 and 48. Margins are 20 pt (between Monzo's 16 and Airbnb's 24, which gives the page more air). Leave 32 pt between sections with one 0.5 pt full-width rule. Leave 8 pt between a group label and its first row.

### Surfaces and colour (each colour has one meaning)
- **Paper:** `#FFFFFF`. The page is always white.
- **Ink:** `#1A1A1A` for text. **Secondary:** `#6B6B6B`. **Rule:** `#E4E2DE` (warm).
- **Stone:** `#F4F2EE`. The *only* tint, used for the composer, the current timeline step and pressed states. It is Headspace's warm grey, not a cool UI grey.
- **Accent, "you can act here":** a deep ink-green `#1F4D3F` (Zopa's dark green, more muted). Used for the primary button, links and tappable values. Nothing else.
- **Done / money in:** `#2E7D4F`, as icons and "+" amounts only.
- **Needs you:** `#A15C00` amber, as icon and word only. For example "We need the death certificate".
- **Stopped / declined:** `#B3261E`, for text and strikethrough only. Never a fill, and never used for the death itself.
- No gradients, no shadows, no illustrations. The only images are real merchant logos.

### Row anatomy (regular payment)
`[20 margin][32 logo, r8][16][title 17 / "Monthly on 3rd" 15 secondary]……[amount 17 tabular / "Next 3 Jan" 13 secondary][20 margin]`. Height 60 pt. A 0.5 pt rule is inset at 68 pt and runs to the trailing margin. Stopped payments: amount struck through in secondary grey, with the subtitle "Stopped 12 Dec · we told Thames Water". Group by **what the bank can do**: "We can stop these", "We'll tell these companies", "You'll need to contact these". The last group is shown at full opacity with a footnote, following Wise's grouping by state.

### Buttons
1. **Primary:** full width, 52 pt, radius 10, accent fill, white 17 pt semibold. One per screen, pinned above the home indicator.
2. **Way out:** an underlined 15 pt text link centred under the primary. For example "Not now", "I don't have it yet", "Talk to someone instead".
3. **Inline actions:** accent-coloured 17 pt text rows in the list (Apple's "Update Billing Address").
4. **Destructive:** never used for the parent's accounts. Stopping a payment uses the primary button *after* a Marcus-style receipt.

No pills, no secondary filled buttons, no icon buttons with labels underneath (Revolut/Wise action circles).

### Icon policy
- Merchant logos at 32 pt, radius 8, for any counterparty. If there's no logo, use two initials on Stone.
- SF Symbols at 17–20 pt, regular weight, for action rows only (Upload, Call, Chat).
- Status glyphs are 16 pt filled (tick, clock, exclamation) in the status colours.
- No icon on data rows, timeline titles or headings.

### Status tracker (probate, funeral funds)
Bumble's monochrome model with Plum's sentences. Done steps get a 20 pt ink disc with a tick, and the date in 13 pt secondary above a 17 pt title. The current step sits on Stone with radius 12, has body copy, and ends with an expectation ("Usually 8–12 weeks. We'll message you when it changes."). Future steps are 15 pt secondary on a 0.5 pt rail. Documents appear inside the step they belong to (Alan).

### Chat
The header is the adviser's first name and role ("Priya · Bereavement team"). A centred 13 pt event line reads "Priya has joined". Her first message acknowledges the death and uses the parent's name, before asking for anything. Her bubbles are white with a 0.5 pt Rule border, the user's bubbles are Stone, radius 16, and "Priya · 10:42" sits under each run of messages. No bot persona; if there's a wait, say so ("A person usually replies within 10 minutes, 8am–8pm").

### Tone of voice
- Use the parent's name ("Margaret's current account"), never "the deceased" in the UI. Legal terms appear only where the law needs them, and are explained once.
- Say what happens, when, and who does it: "We've stopped 6 payments. We'll tell British Gas and BT for you by Friday."
- Every piece of bad news is followed by "You can still…" (Neo).
- Every wait gives a number (Bumble, Alan).
- Every request offers a way out ("I don't have it yet", from Lloyds).
- Avoid: "Seamlessly", "We're sorry for your loss" repeated on every screen (say it once, at the start, in a person's voice), exclamation marks, and success celebrations. A stopped payment gets a quiet tick and a line of text, not Monzo's 3D tick illustration.
- Include Monzo's scam reassurance once, in the account area: "We'll never call to ask you to move Margaret's money."

### What makes it recognisably Last Things
White paper, a serif large title, one ink-green, unsigned amounts with small pence, and timelines that read as sentences. Nothing on screen is decorative.

---

## Reference images (`refs/`)

| File | Source |
|---|---|
| `monzo-direct-debits.jpg` | [Monzo, Subscriptions & Direct Debits](https://mobbin.com/screens/3feb7d59-56c4-4d9a-a24e-372d32ae64e8) |
| `monzo-edit-payment.jpg` | [Monzo, Edit payment](https://mobbin.com/screens/a1ce648a-5c4c-4acf-aff0-17a8dd93b57e) |
| `monzo-call-status.jpg` | [Monzo, Privacy & security / call status](https://mobbin.com/screens/a0a06b80-d459-48bb-9a57-cd523c95c2a6) |
| `starling-account-closed.jpg` | [Starling, Close your account](https://mobbin.com/screens/d34c3652-e66d-4d9b-922c-d6e63a9c4c0b) |
| `starling-space-transactions.jpg` | [Starling, Space transactions](https://mobbin.com/screens/f663a337-b3ca-4b8a-956e-989f713e72b3) |
| `wise-home-transactions.jpg` | [Wise, Home](https://mobbin.com/screens/f1c8f9a2-3a9c-48ff-8e2c-51c0d8b03850) |
| `wise-direct-debit-setup.jpg` | [Wise, Direct Debit account choice](https://mobbin.com/screens/e75ba2cf-5d85-48fd-bc5f-80c6302d242c) |
| `apple-card-balance-details.jpg` | [Apple Wallet, Balance Details](https://mobbin.com/screens/88caae53-8c0f-4247-b60e-1a5a0646b0ad) |
| `apple-wallet-remove-pass.jpg` | [Apple Wallet, pass settings](https://mobbin.com/screens/f3ce79fa-8661-4833-a601-04c40cc95ef5) |
| `revolut-subscription-detail.jpg` | [Revolut, subscription detail](https://mobbin.com/screens/f4e3b120-5492-4171-97c6-be853b4b899d) |
| `copilot-recurring-detail.jpg` | [Copilot, monthly recurring](https://mobbin.com/screens/ef0e6179-820d-4935-9403-c5db0f44d123) |
| `bumble-report-timeline.jpg` | [Bumble, report status](https://mobbin.com/screens/09426d05-9e3c-4a74-b206-da7d04e07ba4) |
| `alan-claim-timeline.jpg` | [Alan, claim status](https://mobbin.com/screens/751decaa-80b3-4dfd-bb78-4f39c3718578) |
| `plum-status-timeline.jpg` | [Plum, investment status](https://mobbin.com/screens/2f132d15-b48c-442c-ad83-33e78e104a53) |
| `zopa-freeze-card.jpg` | [Zopa, freeze card](https://mobbin.com/screens/4b45e21d-cb1e-4d1e-8bf5-a16f24c3d5fb) |
| `marcus-cancel-recurring.jpg` | [Marcus, cancel recurring transfer](https://mobbin.com/screens/10b24ed7-2ff1-4562-9fb8-92ec50b0c58c) |
| `lloyds-id-photo.jpg` | [Lloyds, take a photo of your ID](https://mobbin.com/screens/8c68fd6e-e333-4626-9899-c996c2d1e0f8) |
| `foodpanda-chat-agent.jpg` | [foodpanda, agent chat](https://mobbin.com/screens/dd8175b9-b686-4424-bffc-d5969f604f46) |
| `airbnb-reservation-details.jpg` | [Airbnb, reservation details](https://mobbin.com/screens/f820bfa1-77a5-4adc-bc47-aa22ab860c1b) |
| `things3-project.jpg` | [Things 3, project](https://mobbin.com/screens/ff5ef47a-ab1f-4138-812c-f0169388180c) |

App Store figures: Apple iTunes Search API, GB and US storefronts, queried 13 Dec 2026. Cross-checked against [Monzo on the UK App Store](https://apps.apple.com/gb/app/monzo/id1052238659), [Revolut UK listing](https://apps.apple.com/GB/app/id932493382?mt=8) and [Kroo UK listing](https://apps.apple.com/gb/app/kroo/id1224580897). Third-party snapshots differed: Monzo 307k (page snapshot), Kroo 23.6k ([Finder](https://finder.com/uk/current-accounts/kroo-review)).
