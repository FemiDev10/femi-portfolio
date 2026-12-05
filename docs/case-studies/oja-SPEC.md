# Ọjà: product spec

**One line:** West African meal kits for people in the UK who miss food from home. Pre-portioned ingredients, including the hard-to-find ones, plus step-by-step recipe cards, delivered weekly.

**Name:** Ọjà (Yoruba for "market"). Written with the dot under the O and the grave on the a. In running text, "Ọjà".

**Tagline:** Taste of home, in a box.

## Who it's for

- **The homesick cook** (core). 25–40, grew up in Nigeria, Ghana or Sierra Leone or with parents from there, now in London, Manchester, Birmingham, Leeds. Knows what egusi should taste like. Doesn't have three hours or a market nearby. Fear: "It won't taste like my mum's." Wants: authenticity, the right ingredients (iru, ogiri, uziza, scent leaf, real palm oil, ground crayfish, stockfish).
- **The curious cook** (secondary). Has had jollof at a friend's party, loved it, would never know where to start. Fear: "Too spicy, don't know the ingredients, don't know what to eat it with." Wants: guidance, adjustable heat, explanations.

The redesigned funnel branches at step 01 based on which of these you are. That branch is the heart of the case study.

## Business facts (use consistently)

- Price: £4.99 per serving. 2 or 4 people, 2–4 recipes a week.
- Example: 3 recipes for 2 people = 6 servings = £29.94 + £4.99 delivery. First box 50% off: £17.47 total.
- Delivery days: Thursday or Saturday. Postcode check first. Launch areas: London, Manchester, Birmingham, Leeds.
- Box arrives with a chilled "pepper pack" so heat is adjustable at the table, not cooked in.

## Recipes that exist on the menu (use these names)

Smoky party jollof with grilled chicken · Egusi soup with spinach and pounded yam · Efo riro with assorted meat · Ghanaian light soup with goat · Red red (black-eyed peas, plantain) · Waakye with shito · Peppered suya beef skewers · Ofada stew (ayamase) with brown rice · Moi moi · Fried plantain (dodo) · Pepper soup with catfish · Okra soup with fufu · Jollof spaghetti · Kelewele · Groundnut soup (nkate nkwan) · Sierra Leonean cassava leaf · Senegalese thieboudienne · Akara with pap

## The funnel

### Old funnel (before), 7 steps, ~4 min
Postcode → 01 Meal preferences → 02 Dietary preferences → 03 Household size → 04 Recipes per week → 05 Create account → 06 Delivery details → 07 Payment

### New funnel (after), 11 steps + checkout, ~6 min
Postcode (in area / not in area → waitlist)
01 Who's cooking? (I grew up with this food / I'm new to it) **(new, branches the copy for every later step)**
02 Which kitchen? (Nigerian, Ghanaian, Sierra Leonean, Senegalese, A bit of everything) **(new)**
03 Dishes you miss (photo grid) **(new)**
04 How hot? (4-level heat with a real reference: "Suya spot" level etc.) **(new)**
05 Ingredients to skip (chips: offal, stockfish, crayfish, palm oil, nuts, shellfish, pork, beef) **(new)**
06 Swallow & staples (pounded yam, eba, amala, fufu, rice, none) **(new)**
07 Dietary needs (no restriction, pescatarian, vegetarian, halal, no pork)
08 How often do you cook? (honest time per recipe expectations)
09 Who's at the table? (2 or 4, kids?) — shown with hands reaching into frame, not faces
10 Your taste profile (assurance moment, summarises answers, shows 3 recipes picked for you) **(new)**
11 Your box (plan builder with price)
Then: Create account → Delivery → Payment

## Screens to build (after = brand quality)

| File | Screens |
|---|---|
| `screens/welcome.tsx` | Splash · Welcome (hero photo, Get started / Log in) · Postcode check (filled, in area) · Not in your area yet (waitlist) |
| `screens/taste.tsx` | 01 Who's cooking · 02 Which kitchen · 03 Dishes you miss · 04 How hot |
| `screens/kitchen.tsx` | 05 Ingredients to skip · 06 Swallow & staples · 07 Dietary needs · 08 How often you cook · 09 Who's at the table |
| `screens/plan.tsx` | 10 Taste profile (assurance) · 11 Your box (plan builder) · Create account · Checkout summary |
| `screens/home.tsx` | This week's menu (personalised) · Recipe detail · Cooking mode step · Box on its way (tracking) |
| `screens/before.tsx` | Legacy versions of: Meal preferences · Dietary · Household size · Recipes per week · "Saving your goals" interstitial — plainer, text-heavy, generic, lower-polish but still plausible and tidy. Use a generic system font, grey palette, no photos. |

Funnel steps show `FunnelBar step={n} total={11}`.
