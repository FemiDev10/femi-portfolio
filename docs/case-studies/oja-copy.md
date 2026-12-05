# Ọjà: screen microcopy

Source of truth for every word on the Ọjà screens. Follow `DESIGN.md` (sentence case, no exclamation marks except celebration screens) and `oja-SPEC.md` (prices, dishes, steps).

Two branch variants, chosen at step 01:

- **Home** = "I grew up with this food" (homesick cook)
- **New** = "I'm new to it" (curious cook)

Where only one version is given, it is used for both. Screens in the case study default to the **Home** variant unless a screen says otherwise. Headlines aim for 32 characters or fewer.

Shared funnel chrome (steps 01 to 11): `FunnelBar step={n} total={11}`, back chevron top left, label `Step 03 of 11` in micro type if needed. Primary button: **Continue** unless stated.

Fixed numbers: £4.99 per serving · 3 recipes for 2 = 6 servings = £29.94 + £4.99 delivery = £34.93 · first box 50% off = **£17.47** · delivery Thursday or Saturday · launch cities London, Manchester, Birmingham, Leeds.

---

## welcome.tsx

### Splash
- Wordmark: **Ọjà**
- Line under wordmark (small, muted): Taste of home, in a box.

### Welcome
- Hero photo: egusi soup with pounded yam, close crop.
- Headline: **Taste of home, in a box**
- Sub: West African recipes and the hard-to-find ingredients, portioned and delivered every week.
- Primary: **Get started**
- Secondary (text button): I already have an account · **Log in**
- Footnote (micro, muted): Delivering to London, Manchester, Birmingham and Leeds.

### Postcode check (filled, in area)
- Headline: **Where should we deliver?**
- Sub: We'll check we can reach you before asking anything else.
- Field label: Postcode
- Field value: `M14 5TQ`
- Success row (leaf tick): Good news, we deliver to Manchester.
- Success sub: Boxes arrive Thursday or Saturday.
- Primary: **Continue**

### Not in your area yet (waitlist)
- Headline: **We're not in Bristol yet**
- Sub: We start in London, Manchester, Birmingham and Leeds. Leave your email and we'll tell you the week we reach BS3.
- Field label: Email
- Field placeholder: you@example.com
- Primary: **Join the waitlist**
- Secondary (text button): Try another postcode
- Note (micro): One email when we arrive. Nothing else.

---

## taste.tsx

### 01 Who's cooking?
- Headline: **Who's cooking?**
- Sub: This changes how we talk you through the next few steps.
- Option A
  - Label: **I grew up with this food**
  - Sub: I know what egusi should taste like. I just miss it.
  - Photo: hands stirring a pot
- Option B
  - Label: **I'm new to it**
  - Sub: I've had jollof at a party and want to learn more.
  - Photo: a plate of jollof with plantain
- Primary: **Continue**
- Shown selected in case study: Option A

### 02 Which kitchen?
- Headline (Home): **Which kitchen is home?**
- Headline (New): **Where would you like to start?**
- Sub (Home): Pick the one you grew up with. You can add others later.
- Sub (New): Each region cooks differently. Pick one, or try a bit of everything.
- Options (label · sub)
  - **Nigerian** · Jollof, egusi, efo riro, ayamase
  - **Ghanaian** · Light soup, waakye, red red, kelewele
  - **Sierra Leonean** · Cassava leaf, groundnut soup
  - **Senegalese** · Thieboudienne, yassa
  - **A bit of everything** · A mix from across the region
- Multi-select: no. Selected in case study: Nigerian.
- Primary: **Continue**

### 03 Dishes you miss
- Headline (Home): **Which dishes do you miss?**
- Headline (New): **Which of these look good?**
- Sub (Home): Pick at least three. Your first box starts here.
- Sub (New): Pick at least three. We'll explain anything new.
- Grid tiles (photo + name; New variant adds a one-line description)
  - **Egusi soup** · New: Melon seed and spinach stew, rich and nutty
  - **Party jollof** · New: Smoky tomato rice with grilled chicken
  - **Efo riro** · New: Spinach stew with peppers and assorted meat
  - **Ayamase** · New: Green pepper stew, served with ofada rice
  - **Suya skewers** · New: Grilled beef with peanut spice
  - **Dodo** · New: Fried sweet plantain
- Counter (small, under grid): 3 picked
- Selected in case study: Egusi soup, Party jollof, Efo riro
- Primary: **Continue**

### 04 How hot?
- Headline: **How hot do you like it?**
- Sub (Home): Every box comes with a pepper pack, so you can add more at the table.
- Sub (New): Don't worry about getting this exactly right. Every box comes with a pepper pack so you can add heat at the table.
- Levels (pips 1 to 4 in gold; label · reference)
  - Home
    1. **Gentle** · Pepper on the side, fine for kids
    2. **Party jollof** · Warm, the way it's served at a wedding
    3. **Suya spot** · A proper kick, like the stand on the corner
    4. **Full ata rodo** · Scotch bonnet, no apologies
  - New
    1. **Gentle** · Milder than a korma
    2. **Warm** · About a tikka masala
    3. **Hot** · About a madras
    4. **Very hot** · Hotter than a vindaloo
- Default selection: Home = level 3, New = level 2
- Note row (pepper icon): Pepper pack included in every box.
- Primary: **Continue**

---

## kitchen.tsx

### 05 Ingredients to skip
- Headline: **Anything you'd rather skip?**
- Sub (Home): We'll swap it out and keep the dish tasting right.
- Sub (New): Some of these may be new to you. Skip anything you're unsure about, we'll swap it.
- Chips (multi-select)
  - Offal
  - Stockfish
  - Crayfish
  - Palm oil
  - Nuts
  - Shellfish
  - Pork
  - Beef
- Info line (New only, small, muted): Crayfish and stockfish add a deep, savoury flavour. Most people keep them.
- Selected in case study: Offal
- Primary: **Continue**
- Secondary (text button): Nothing to skip

### 06 Swallow & staples
- Headline (Home): **What do you eat it with?**
- Headline (New): **Pick your sides**
- Sub (Home): Choose your swallow and staples. Pick as many as you like.
- Sub (New): Soups and stews are eaten with a soft dough called swallow, or with rice. Pick what sounds good.
- Options (label · sub; New subs shown only in New variant)
  - **Pounded yam** · New: Smooth and stretchy, the classic with egusi
  - **Eba** · New: Made from garri, slightly sour
  - **Amala** · New: Dark yam flour, earthy
  - **Fufu** · New: Soft cassava dough, mild
  - **Rice** · New: White or ofada
  - **None for me** · Just the soup or stew
- Selected in case study: Pounded yam, Rice
- Primary: **Continue**

### 07 Dietary needs
- Headline: **Any dietary needs?**
- Sub: We'll only show recipes that fit.
- Options (single select)
  - **No restrictions**
  - **Pescatarian** · Fish, no meat
  - **Vegetarian** · No meat or fish
  - **Halal** · Halal meat only
  - **No pork**
- Selected in case study: Halal
- Primary: **Continue**

### 08 How often do you cook?
- Headline: **How often do you cook?**
- Sub: Be honest. Most of our recipes take 35 to 50 minutes.
- Options (label · sub)
  - **Twice a week** · 2 recipes. We'll lean towards quicker dishes.
  - **Three times a week** · 3 recipes. Most popular.
  - **Most nights** · 4 recipes. Includes a slow weekend cook.
- Note (clock icon, small): Slow dishes like ofada stew take over an hour. We'll always label them.
- Selected in case study: Three times a week
- Primary: **Continue**

### 09 Who's at the table?
- Headline: **Who's at the table?**
- Sub: So we pack the right amount.
- Options (photo of hands reaching into a shared bowl)
  - **2 people** · 2 pairs of hands
  - **4 people** · 4 pairs of hands
- Toggle row: **Children eat with us** · We'll keep a mild portion aside before the pepper goes in.
- Selected in case study: 2 people, toggle off
- Primary: **Continue**

---

## plan.tsx

### 10 Your taste profile (assurance)
- Micro label: YOUR TASTE PROFILE
- Headline (Home): **This should taste like home**
- Headline (New): **Here's where you'll start**
- Summary chips: Nigerian · Suya spot heat · No offal · Halal · Pounded yam, rice
- Sub: Three recipes picked for your first box.
- Recipe cards (photo · name · time · "In the box" line)
  - **Egusi soup with spinach and pounded yam** · 45 min · In the box: ground crayfish, egusi seeds, palm oil
  - **Smoky party jollof with grilled chicken** · 50 min · In the box: pepper base, smoked paprika, bay
  - **Efo riro with assorted meat** · 40 min · In the box: iru, stockfish, palm oil
  - (Halal + no offal applies: efo riro card shows "Made with halal beef, no offal")
- Callout (Home): The hard bits are in the box. No market trip.
- Callout (New): Everything you need is in the box, including the ingredients you won't find at the supermarket.
- Primary: **See my box**
- Secondary (text button): Change my answers

### 11 Your box (plan builder)
- Headline: **Your box**
- Row: People · stepper `2` (options 2, 4)
- Row: Recipes a week · stepper `3` (options 2, 3, 4)
- Price lines
  - 6 servings × £4.99 · £29.94
  - Delivery · £4.99
  - First box 50% off · −£17.46
  - **First box total · £17.47**
- Sub (small, muted): Then £34.93 a week. Skip or cancel any week before Tuesday.
- Delivery day chips: **Thursday** · Saturday
- Primary: **Continue to sign up**

### Create account
- Headline: **Save your box**
- Sub: So we can remember your taste profile.
- Primary: **Continue with Apple**
- Secondary: Continue with Google
- Divider: or
- Field: Email · placeholder `you@example.com`
- Field: Password · helper `At least 8 characters`
- Button (outline): **Continue with email**
- Legal (micro): By continuing you agree to our Terms and Privacy Policy.

### Checkout summary
- Headline: **Check your first box**
- Box row: 3 recipes for 2 · Thursday 17 December
- Address row: Flat 2, 14 Wilmslow Road, Manchester M14 5TQ · Change
- Payment row: Apple Pay · Change
- Price lines
  - Subtotal · £34.93
  - First box 50% off · −£17.46
  - **Total today · £17.47**
- Note (small): Pepper pack included. You'll get a reminder before every box.
- Primary: **Pay £17.47**

---

## home.tsx

### This week's menu (personalised)
- Micro label: WEEK OF 17 DECEMBER
- Headline: **Your menu this week**
- Sub: Picked from your taste profile. Change anything until Tuesday.
- Recipe rows (photo · name · time · heat pips · tag)
  - Egusi soup with spinach and pounded yam · 45 min · 3 · Your pick
  - Smoky party jollof with grilled chicken · 50 min · 3 · Your pick
  - Efo riro with assorted meat · 40 min · 3 · Your pick
- Section: **More to try**
  - Peppered suya beef skewers · 30 min · 3
  - Ofada stew (ayamase) with brown rice · 75 min · 4 · Weekend cook
  - Moi moi · 60 min · 1
- Primary (sticky): **Confirm 3 recipes**

### Recipe detail
- Hero photo: egusi soup
- Headline: **Egusi soup with spinach and pounded yam**
- Meta row: 45 min · Serves 2 · Suya spot heat
- Sub: A rich melon seed soup the way it's made on a Sunday. Heat goes in at the table with your pepper pack.
- Section: **In your box**
  - Ground egusi seeds, 80g
  - Ground crayfish, 15g
  - Red palm oil, 40ml
  - Spinach, 200g
  - Halal beef, 300g
  - Pepper base, 1 pouch
  - Pounded yam flour, 250g
  - Pepper pack (chilled)
- Section: **From your cupboard** · Salt, 1 stock cube, water
- Primary: **Start cooking**

### Cooking mode step
- Micro label: STEP 3 OF 7
- Headline: **Fry the egusi**
- Body: Stir the ground egusi into the hot palm oil. Keep it moving for 5 minutes until it smells toasty and starts to clump.
- Timer chip: 5:00 · Start timer
- Tip (small, muted): If it catches on the bottom, turn the heat down. A little colour is fine.
- Buttons: Back · **Next step**

### Box on its way (tracking)
- Headline: **Your box is on its way**
- Sub: Arriving Thursday between 8am and 12pm.
- Timeline
  - Packed · Wednesday 9:40pm (done)
  - Out for delivery · Thursday 7:15am (current)
  - Delivered
- Note (snowflake icon): Chilled items stay cold for 24 hours. Pop the pepper pack in the fridge.
- Primary: **Track my box**
- Secondary (text button): Get delivery help

---

## before.tsx (legacy, generic baseline)

Plain, text-led, system font, grey. Generic meal-kit tone. Header on each: back chevron and `Step n of 7` text.

### Meal preferences (Step 1 of 7)
- Headline: **Tell us about your preferences**
- Sub: Select all that apply.
- Checkbox list
  - Meat & veggies
  - Family friendly
  - Quick & easy
  - Calorie smart
  - Pescatarian
  - Vegetarian
  - Global cuisines
- Button: **Next**

### Dietary preferences (Step 2 of 7)
- Headline: **Do you have any dietary preferences?**
- Sub: We'll do our best to accommodate them.
- Radio list
  - None
  - Low carb
  - Low calorie
  - Gluten free
  - Dairy free
  - Vegetarian
- Button: **Next**

### Household size (Step 3 of 7)
- Headline: **How many people are you cooking for?**
- Options (grey placeholder image blocks, no photos)
  - 2 people · Couple
  - 4 people · Family
- Button: **Next**

### Recipes per week (Step 4 of 7)
- Headline: **How many recipes per week?**
- Segmented control: 2 · **3** · 4 · 5
- Sub: Price per serving: £4.99
- Button: **Next**

### Saving your goals (interstitial)
- Spinner
- Headline: **Saving your goals…**
- Sub: Please wait while we personalise your experience.
