# Ọjà: UI references (Mobbin, iOS)

Research for the Ọjà screens listed in `docs/case-studies/oja-SPEC.md`. All links go to Mobbin (iOS). 15 searches run on 2026-12-05; no usage-limit errors.

**Coverage note.** Mobbin's iOS library has full HelloFresh and Blue Apron sign-up flows, and Wonder's menu. It has **no Gousto, Mindful Chef or Green Chef** iOS entries (a "Gousto onboarding" search came back with unrelated Mindvalley screens). So where the brief mentions those brands, the closest patterns come from recipe and food-ordering apps instead: Julienne, Kitchen Stories, Cherrypick, CREME, Uber Eats, CAVA, Chipotle.

Key flows to open first:
- [HelloFresh, Creating an account (23 screens)](https://mobbin.com/flows/f7979648-8534-49f2-bc5f-b3be4760354c?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). The closest real version of our "before" funnel: zip code → meal preferences → "saving your goals" interstitial → plan → account → address.
- [Blue Apron, Onboarding (14 screens)](https://mobbin.com/flows/93aeb2f0-4ce8-4a25-b82f-e5de5e30cca0?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Splash, photo welcome, plan with per-serving price, "Step 2 of 4" account.

---

## `screens/welcome.tsx`: Splash · Welcome · Postcode check · Not in your area

**References**
- [HelloFresh, splash and welcome (flow)](https://mobbin.com/flows/b8c24066-cf86-473e-b353-519ffa22782f?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Brand-green splash, then a cropped box photo, a two-line headline, and stacked Sign up / Log in buttons.
- [Blue Apron, onboarding flow](https://mobbin.com/flows/93aeb2f0-4ce8-4a25-b82f-e5de5e30cca0?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). The welcome photo fills the top ~55%. The line "Get started for as little as $7.99 per serving" sits under it, with GET STARTED (filled) above BROWSE THE MENU (text link).
- [HelloFresh, zip code check](https://mobbin.com/screens/25613948-0b65-4265-b0ad-7dd9368ad262?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). The headline "Let's check if we deliver to your area" sits above a single labelled field, with an illustration of a delivery van and a Continue button that stays disabled until the field is filled.
- [Glovo, out of delivery area](https://mobbin.com/screens/18adc1d5-8454-4280-af3f-a10e4d49028f?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). The copy says "We can't deliver here. At least not yet." It is honest and hopeful, but the screen gives no next step beyond re-searching.

**Takeaways**
1. **Splash = accent colour + wordmark only.** HelloFresh and Blue Apron both do a flat brand-colour field with a centred mark, nothing else. Ọjà: accent-colour field, "Ọjà" wordmark centred, no tagline. Keep the splash quiet so the welcome photo hits harder.
2. **Welcome: photo in the top half, words and two buttons in the bottom half.** Blue Apron's split puts the photo at about 0–460 pt, copy at about 480–560 pt, and buttons from 700 pt down. Use a real jollof or egusi overhead shot, a 2-line display headline ("Taste of home, in a box."), one 15 pt line of support copy, then a 56 pt "Get started" button and a plain-text "I already have an account" link. HelloFresh gives the two buttons equal weight (black fill vs outline), which splits attention. Make Log in a text link instead.
3. **Put the price on the welcome screen.** Blue Apron's "as little as $7.99 per serving" gets the price objection out of the way before the quiz. Ọjà: "From £4.99 a serving. Delivered Thursday or Saturday."
4. **Postcode check is a single-field screen.** Follow HelloFresh: the headline asks the question, there's one field, and Continue is disabled until the input is valid. For the filled state, show a check icon inside the field plus a confirmation line under it ("Good news, we deliver to SE15 on Thursdays and Saturdays"). Skip the decorative illustration; DESIGN.md bans it and it adds nothing.
5. **Not-in-area must give a next step.** Glovo's "at least not yet" tone is right, but it leaves you stranded. Ọjà: headline "We're not in Bristol yet", a line listing the launch cities, an email field, and a "Tell me when you arrive" primary button. Add a secondary "Try another postcode" link.

---

## `screens/taste.tsx`: 01 Who's cooking · 02 Which kitchen · 03 Dishes you miss · 04 How hot

**References**
- [HelloFresh, "What kind of meals do you like?"](https://mobbin.com/flows/f7979648-8534-49f2-bc5f-b3be4760354c?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) (screen 2 of the flow). A 2-column grid of icon tiles with a corner check badge and a green tint fill when selected.
- [Uber Eats, "Choose 3 that you like"](https://mobbin.com/screens/2c417675-e45f-4034-b291-900cef71d6bd?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Circular dish photos scattered loosely with labels underneath. Continue stays disabled until 3 are picked, with Skip under it.
- [Hypelist, "What are you into?"](https://mobbin.com/screens/6d3503cb-dbd5-4821-a33a-565c9b2d4332?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Photo tiles with the label on the image and a radio ring top-right. "Select 5 or more items" sits under the subhead.
- [ABY Journal, "your current relationship with journaling?"](https://mobbin.com/screens/2e17a093-3930-41e0-a082-21ecd6344a68?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Three stacked option cards, each with a bold title and a muted one-line description ("New to this / I'm just beginning"). A small "That resonates..." eyebrow above the question echoes the previous answer.
- [Taco Bell, None / Easy / Regular / Extra](https://mobbin.com/screens/57bb6fc2-e759-4ef2-b577-4260aff9b9f8?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [Panera, Light / Regular / Extra](https://mobbin.com/screens/ab38b15e-b710-48ab-be91-90c0bb265ee9?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Segmented intensity pills. These are the only "level" selectors Mobbin has; no real chilli/heat scale exists.

**Takeaways**
1. **01 Who's cooking: two big cards, each with a title and a one-line description, like ABY.** "I grew up with this food / I know what egusi should taste like" vs "I'm new to it / I've had jollof at a party and want more". Two options fill the vertical space, so make each card about 120 pt tall with a photo crop on the left (On's "Who do you shop for most?" pattern: [On](https://mobbin.com/screens/e888ef87-3e73-4ca6-9ac5-d3a2807ac0cb?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), photo left, label right, 1 pt ink border when selected).
2. **Steal ABY's eyebrow echo for the branch.** A small muted line above each later headline that reflects step 01 ("Cooking from memory" vs "Starting fresh") makes the branching visible in every screenshot, and the branch is the case study's main idea.
3. **03 Dishes you miss: a 2-column photo grid with labels under the photo, not on it.** Hypelist puts labels over the image, which hurts contrast and fails DESIGN.md's 4.5:1 rule on busy food shots. Uber Eats' circular crops look playful but are hard to scan. Use 2 columns × 167 pt tiles (390 − 40 gutters − 16 gap) with a 4:3 photo, the dish name at 15 pt under it, and a selected state of accent border + tint + check badge in the top-right corner (HelloFresh's badge placement). Show the "Pick at least 3" rule in the subhead *and* in the button label ("Pick 2 more" → "Continue"), not only by greying out the button the way Uber Eats does.
4. **04 How hot: build a 4-row vertical scale.** Taco Bell and Panera's pills only say "Regular/Extra", which means nothing on its own. Each row gets a level name plus a real-world anchor: "Mild / Like a fried-rice party plate", "Medium / Mum's everyday stew", "Hot / Suya spot", "Very hot / Pepper soup that makes you sweat". Add 1–4 filled pepper glyphs (lucide `Flame`) so heat isn't shown by colour alone. Close with a fixed line above the button: "Every box comes with a chilled pepper pack, so you can turn it up at the table."
5. **Avoid HelloFresh's 3-tick multi-select on a single-answer question.** Their meal-type grid lets you tick 3 tiles with no limit stated. For 02 Which kitchen, say up front whether it's pick-one or pick-many ("Pick any that feel like home") and keep "A bit of everything" as its own full-width last row.

---

## `screens/kitchen.tsx`: 05 Ingredients to skip · 06 Swallow & staples · 07 Dietary needs · 08 How often you cook · 09 Who's at the table

**References**
- [BitePal, food restrictions chips](https://mobbin.com/screens/01f40229-3408-4b77-88ab-494d395ab531?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A centred cloud of pill chips with a leading dot that fills when selected, and a "+1" overflow chip.
- [Julienne, allergies grid](https://mobbin.com/screens/b0c41676-498a-485c-b140-17568f730988?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [its "Other" free-text field](https://mobbin.com/screens/25ff34e9-a8d6-46a6-88c8-ae9385a09493?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). The primary button reads **"No allergies"** until you pick something, so the empty answer is one tap.
- [Julienne, dietary preferences](https://mobbin.com/screens/69d94808-832c-4be4-a6b5-d7260b654b9b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A list of cards, each with a title and a one-line definition ("Pescatarian / No meat and poultry but includes fish and seafood"). "None, I eat everything" comes last with "Don't worry, you can update this later."
- [Chipotle, nutrition preferences](https://mobbin.com/screens/eac3b77e-89c2-4c9a-acb2-e9de7fe3119c?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Chips grouped under small headings (Plant based / Lifestyle / I'm avoiding), with the avoid group in a warning tint.
- [Commons, "How many people live in your home?"](https://mobbin.com/screens/784ed1a9-c1a3-4a38-8bf9-905472f6a987?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). A 2×3 grid of number tiles, with a "2 OF 14" counter and a progress bar. [Airbnb "Who?"](https://mobbin.com/screens/0803d160-4188-41ac-bb17-c78582e51ee3?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) uses stepper rows with an age caption under each label.

**Takeaways**
1. **05 Ingredients to skip: chips, but left-aligned and wrapping, not centred.** BitePal's centred chip cloud looks lively but has ragged edges on both sides and breaks the 20 pt grid. Use left-aligned wrapping chips, 44 pt tall, 8 pt gaps. Group them like Chipotle, under two small labels: "Proteins" (offal, stockfish, crayfish, shellfish, pork, beef) and "Other" (palm oil, nuts). For the homesick branch, add a muted one-line note under stockfish and crayfish ("Skipping these changes the taste of egusi and efo") so the trade-off is honest.
2. **Steal Julienne's button-as-default-answer.** The bottom button says "I eat everything" while nothing is selected and changes to "Continue" once a chip is on. That removes the "do I have to pick something?" pause on steps 05 and 07.
3. **07 Dietary needs: a single-select list with a definition line under each option** (Julienne). It matters more here because "Halal" and "No pork" overlap. Write "Halal / Certified halal meat, no pork or alcohol" and "No pork / Other meats aren't halal-certified".
4. **06 Swallow & staples: a photo grid (same tile as step 03), because the photos do the explaining.** A curious cook can't tell eba from amala by name, which is why Julienne's allergy grid uses photo objects. Add a 13 pt caption under each name for the new-to-it branch ("Eba / made from cassava, firm and smooth").
5. **09 Who's at the table: two large tiles (2 / 4), not a stepper.** Commons' number grid is fast, and Airbnb's steppers suit open-ended counts. Ọjà only sells 2 or 4, so use two tall tiles with the hands-in-frame photo, and put a separate yes/no row under them: "Cooking for kids too? We'll flag the milder dishes." 08 How often you cook uses the ABY / Me+ stacked option-card pattern ([Me+](https://mobbin.com/screens/21f7cee4-6352-4354-8b70-dd605fb3ee2b?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp): icon left, label, check badge right on a tinted fill), each with an honest time ("Weeknights / Recipes under 40 min" vs "Weekends / I'll spend 2 hours on a proper pot").

---

## `screens/plan.tsx`: 10 Taste profile · 11 Your box · Create account · Checkout summary

**References**
- [HelloFresh, "Your meal plan"](https://mobbin.com/screens/43aedf98-70c9-4651-a096-aadbe9065e4f?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Two segmented controls (servings 2/3/4/6, recipes 2–6). A **sticky footer bar** reads "6 total meals at ~~$10.99~~ $5.49 per serving" next to Continue.
- [Blue Apron, meals per week](https://mobbin.com/flows/93aeb2f0-4ce8-4a25-b82f-e5de5e30cca0?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Each option card carries its own per-serving price ("3 meals / $10.99 per serving"), with an Order Summary block under it (price per serving, shipping, first order subtotal).
- [HelloFresh, plan summary sheet](https://mobbin.com/screens/7c75827c-a626-43d1-b70f-288c2f35e1f1?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Struck-through full prices next to discounted ones on every line: box price, shipping, first box total.
- [Polarsteps, "Travel DNA"](https://mobbin.com/screens/c5dd04e6-b90b-47da-b819-21f8e8652620?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [Cal AI, plan summary](https://mobbin.com/screens/f082a02c-7c69-48e6-8eda-46a84f59bc21?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Polarsteps gives a named profile plus 5 icon-led bullets, each restating an answer. Cal AI shows the result card first, then a "Your info / Based on your inputs" recap with a small pencil "edit" on each value.
- [Blue Apron, "Step 2 of 4 / Create an account"](https://mobbin.com/flows/93aeb2f0-4ce8-4a25-b82f-e5de5e30cca0?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [HelloFresh, Create account](https://mobbin.com/flows/f7979648-8534-49f2-bc5f-b3be4760354c?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Sign in with Apple first, then a single email field. HelloFresh adds a "What's waiting for you" box (50% off, money-back guarantee, pause anytime) under the form.

**Takeaways**
1. **10 Taste profile = Polarsteps' structure with food in it.** A small eyebrow ("Your taste profile"), a named result ("A Lagos weekend cook"), then 4–5 rows that each restate one answer in plain words ("Hot, suya-spot hot", "No stockfish", "Pounded yam with your soups"). Finish with a horizontal row of **3 real recipe cards** ("Picked for you: Egusi soup, Smoky party jollof, Pepper soup with catfish"). Add Cal AI's per-row edit affordance (a small "Change" link, not a pencil icon) so assurance doesn't feel like a trap.
2. **Avoid HelloFresh's "Got it! We're saving your goals" interstitial** ([flow](https://mobbin.com/flows/f7979648-8534-49f2-bc5f-b3be4760354c?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), screen 3). It is a fake loading bar with a generic benefit line ("Waste less food"). Our "before" screens should reproduce it; the "after" replaces it with step 10, which actually *shows* what was understood.
3. **11 Your box: Blue Apron's price-inside-the-option plus HelloFresh's sticky total bar.** Put "2 people" / "4 people" as two tiles and "2 / 3 / 4 recipes" as three tiles. Inside each recipe tile, show the box price for the current household size ("3 recipes / £29.94"). That way the price is visible before you tap, not after. Pin a footer above the button: "6 servings · £4.99 each · first box £17.47". It updates live, so the total never surprises.
4. **Show the discount maths once, on the checkout summary, HelloFresh-style:** "Box (3 recipes for 2) ~~£29.94~~ £14.97 · Delivery ~~£4.99~~ £2.50 · First box £17.47", then the delivery day ("Arrives Thursday 10 Dec") as its own row with an Edit link (the [Warby Parker review screen](https://mobbin.com/screens/4b2ea62b-691c-431a-ac47-a63660826252?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) pattern: grouped card, section title + Edit right, button label carries the total "Place order · £17.47"). State the recurring price under the button: "Then £34.93 a week. Skip or pause any week."
5. **Create account: keep it to Apple + email, with the step counter.** Blue Apron's "Step 2 of 4" eyebrow plus a "You'll use this to manage your subscription each week" subline explains why the screen exists. HelloFresh's below-the-fold promo box and marketing-consent fine print add clutter. Ọjà keeps one reassurance line: "Your taste profile is saved to this account."

---

## `screens/home.tsx`: This week's menu · Recipe detail · Cooking mode · Box on its way

**References**
- [Blue Apron, weekly menu](https://mobbin.com/screens/c76e2e0a-147f-41e1-a4b5-5579cc50c433?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Week tabs (THIS WEEK / NEXT WEEK / dates), a delivery pill ("Delivery for Sat, Aug 1"), circular category shortcuts, and list rows with photo left, title + "with ..." subline, and "$11.49/serv · 35m · 720 Cal".
- [Wonder, menu with week sheet](https://mobbin.com/screens/d518d0f1-4759-4bb3-aa70-c79e564167a2?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). "Menu for Apr 14–20" plus "Earliest delivery by Fri, Apr 18" pinned under the title.
- [HelloFresh, recipe detail](https://mobbin.com/screens/e8dab715-c022-45b3-ada5-81ca580c28fe?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Hero photo, then title + a chilli glyph for spicy, "with ..." subline, and a 4-up stat row (Total 35 min · Calories · Protein · Difficulty). Allergens follow, then ingredients "For 2 servings" with small cut-out ingredient photos.
- [HelloFresh, cooking step](https://mobbin.com/screens/a8ce2bb8-cecc-423b-aaaf-53e3e00e333a?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [Kitchen Stories, cooking step](https://mobbin.com/screens/85a4ace6-390e-40b5-a231-14f134af1752?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [Crouton, floating timer](https://mobbin.com/screens/a1e36578-a1a5-434b-b191-95eb3ce53cae?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp).
- [Bolt Food, delivery timeline](https://mobbin.com/screens/9509b853-f44c-425e-81c0-c6e96efffe2c?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp) and [Walmart, "Arrives today by 10pm"](https://mobbin.com/screens/da5c3b1c-2ff5-424f-ab22-dd8009a58e7f?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp). Bolt uses a vertical timeline with timestamps left and green check nodes. Walmart puts a big headline ETA above a 4-node horizontal stepper (Placed / Preparing / On the way / Delivered).

**Takeaways**
1. **Menu header answers "when" before "what".** Copy Wonder and Blue Apron: the title "This week" plus a pill "Arrives Thu 10 Dec · choose by Sun 6 Dec 23:59". The cut-off matters more than the week tabs. Then a personalised strip ("Picked for your taste: 3 of 18") before the full list.
2. **Menu row anatomy, from Blue Apron, tightened:** 96 pt photo left, dish name (17 pt, 2 lines max), a "with ..." subline ("with pounded yam"), and a meta line "45 min · Hot · £4.99/serving". Add a "Matches your profile" tag only on picks, and a check badge on recipes already in the box. Avoid Blue Apron's mixed blue links ("2 Protein Options") inside rows; it introduces a second accent.
3. **Recipe detail: HelloFresh's 4-up stat row works, with Ọjà's own stats.** Use Time · Heat (pepper glyphs) · Difficulty · Serves. Under it, "In your box" (pre-portioned items with photos, marking the hard-to-find ones: iru, uziza, scent leaf) and "From your cupboard" (salt, oil, water). That split is Ọjà's value proposition, so make it visible.
4. **Cooking mode: one step per screen, a big photo, a numbered badge, and inline tappable timers.** HelloFresh's step screen has the right parts (dot progress "Step 2 of 6", photo, numbered circle, "Start 'Cook Pasta' 09:00" timer rows) but sets the body in dense 14 pt with bullets. Use Kitchen Stories' approach: one or two sentences at about 22 pt with the time inline and tappable. Show "uses: ½ bag ground crayfish" chips above the text. When a timer is running, float it as a pill (Crouton) so it survives step changes.
5. **Box on its way: Walmart's big ETA plus a 4-node stepper, then Bolt's timestamped log.** Headline: "Arriving Thursday, 8–10am". Stepper: Packed / Chilled & sealed / Out for delivery / Delivered. Under it, a "What's in your box" row of the 3 recipe thumbnails and a "Pepper pack is in the chilled pouch" note. Skip the courier map; a weekly box isn't a 20-minute food order.

---

## `screens/before.tsx`: legacy screens

**References**: [HelloFresh, meal preferences + "saving your goals" + plan](https://mobbin.com/flows/f7979648-8534-49f2-bc5f-b3be4760354c?tab=screens&utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [Kitchen Stories, dietary preferences](https://mobbin.com/screens/4c650f91-a881-48c5-b597-d569266bd0f8?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp), [Commons, household number grid](https://mobbin.com/screens/784ed1a9-c1a3-4a38-8bf9-905472f6a987?utm_source=claude&utm_medium=ai-assistant&utm_source_platform=mcp).

**Takeaways**
1. Model "Meal preferences" on HelloFresh's 2×3 icon tiles, but with generic categories (Meat & veg, Vegetarian, Quick, Family friendly). The point is that nothing in it is West African.
2. "Dietary" = Kitchen Stories' outlined full-width pill list (None / Vegetarian / Vegan / Pescatarian). There's no halal option, and that absence is the problem the redesign solves.
3. "Household size" = HelloFresh's segmented control 2 / 3 / 4 / 6 with no explanation of what changes.
4. "Saving your goals" = HelloFresh's interstitial: centred "Got it! We're saving your goals", a single benefit chip, and a thin progress bar labelled "Saving your progress". Plausible and tidy, but it says nothing about *you*.

---

## Patterns to steal

- **Price inside the option** (Blue Apron "3 meals / $10.99 per serving") **plus a sticky live total** (HelloFresh "6 total meals at $5.49 per serving"). Together they mean nobody meets the price for the first time at checkout.
- **Button doubles as the empty answer** (Julienne "No allergies" until something is picked). Use on 05 Ingredients to skip and 07 Dietary needs.
- **A one-line definition under every option** (Julienne dietary list, ABY option cards). Needed for halal vs no pork, eba vs amala, and the heat levels.
- **Eyebrow that echoes the previous answer** (ABY "That resonates..."). Use it to make the step-01 branch visible on every later screen.
- **A named profile with restated answers and per-row Change links** (Polarsteps + Cal AI). Use for the step 10 assurance screen.
- **Big ETA headline above a 4-node stepper** (Walmart) for the box tracking screen.
- **Tappable inline times with a floating timer pill** (Kitchen Stories + Crouton) for cooking mode.
- **"Step 2 of 4" eyebrow plus a "why we need this" line** on Create account (Blue Apron).

## Patterns to avoid

- **The fake-progress "saving your goals" interstitial** (HelloFresh). Use it only in `before.tsx`.
- **Labels set on top of food photos** (Hypelist, Skip cuisines). They fail contrast on busy plates; put the label under the photo.
- **Centred chip clouds** (BitePal, Alma). The ragged edges break the 20 pt grid. Use left-aligned wrapping chips.
- **Multicolour selected states** (Alma's red/pink/teal chips, Blue Apron's extra blue links). DESIGN.md says one accent marks selection.
- **Equal-weight Sign up / Log in buttons** on the welcome screen (HelloFresh). Make Log in a text link.
- **Dead-end out-of-area screens** (Glovo). Always offer a waitlist field and "try another postcode".
- **Vague intensity labels** like "Light / Regular / Extra" (Panera, Taco Bell) for heat. Every level needs a real-world anchor.
- **Dense bulleted step text at 14 pt** (HelloFresh cooking step). Cooking mode is read from a metre away with wet hands, so use large type and one action per step.
- **Marketing fine print and promo boxes stacked under the account form** (HelloFresh Create account). Keep one reassurance line.
- **Emoji or cartoon illustration as option icons** (Cherrypick dietary, CREME food mood, Me+ mascot). DESIGN.md requires real photography and lucide icons only.
