/* Ọjà case study copy. Self-initiated concept: no shipped results, no real users.
   Anything numeric about outcomes is a target, and is labelled as one. */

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

export const meta: Meta = {
  name: "Ọjà",
  year: "2026",
  tagline: "Taste of home, in a box.",
  role: "Product design, UX research, interaction design, prototyping",
  type: "Self-initiated concept",
  timeline: "December 2026",
  platform: "iOS",
  team: "Solo: research, design, prototype",
};

/* Two inline icon tokens: {icon:pepper} and {icon:box}. */
export const context =
  "Ọjà is a concept meal kit for people in the UK who miss West African food {icon:pepper}. I redesigned the sign-up so it learns how you eat before it asks you to pay, and so the first box {icon:box} tastes like someone’s kitchen, not a guess at one.";

export const targets: Target[] = [
  {
    value: "+4pp",
    label: "Target: sign-up completion",
    detail:
      "Against a 7-step generic baseline. Measured as accounts with a confirmed first box divided by postcode checks that came back in area, over the first 8 weeks.",
  },
  {
    value: "60%",
    label: "Target: second box kept",
    detail:
      "Share of first-box customers who don’t skip or cancel their second week. This is the number that tells me whether the first box matched the promise.",
  },
  {
    value: "<10%",
    label: "Target: heat complaints",
    detail:
      "Share of recipe ratings in the first month that mention the food being too hot or too bland. A proxy for whether the heat step set honest expectations.",
  },
];

export const problem: string[] = [
  "The UK meal kit market is crowded, but it is built around one idea of dinner. HelloFresh, Gousto and Mindful Chef all ask a similar handful of questions up front: what you like, what you can’t eat, how many people, how many recipes. West African dishes appear now and then as a single recipe, not a cuisine you can choose and come back to every week.",
  "For someone who grew up eating egusi on a Sunday, that gap is the whole problem. The hard part of cooking it in Leeds isn’t the method. It’s finding iru, ogiri, uziza and proper palm oil without a Saturday trip across town, and then trusting that the result will taste right. For someone who has only had jollof at a friend’s party, the problem is the opposite: they don’t know what to order, how hot it will be, or what to eat it with.",
  "A generic funnel treats both people the same and asks neither of them the questions that matter. So I started with a familiar 7-step sign-up and asked a simple question: what would it take for the first box to feel like it was packed by someone who knows you?",
];

export const insights: Insight[] = [
  {
    title: "Authenticity anxiety comes first",
    body:
      "Read enough diaspora food threads, recipe comments and reviews of the few West African meal kits that exist and one worry repeats: “it won’t taste like my mum’s”. Price comes up later, and less often. The funnel had to earn trust before it asked for money, which meant naming regions and dishes rather than offering a vague “African” tick box.",
  },
  {
    title: "Newcomers are scared of heat, not flavour",
    body:
      "Newcomers tend to love the dishes and fear one thing: being caught out by scotch bonnet. A single “spicy?” toggle didn’t help them, because they had no idea what spicy meant in this cuisine. They needed a reference point they already knew.",
  },
  {
    title: "The ingredients are the product",
    body:
      "Recipes are free online. What people can’t easily get is ground crayfish, stockfish, uziza seed or locust beans in the right amount. That is the real reason to pay, and it is the part a recipe website can’t give you. That belonged at the moment of decision, not buried on a marketing page.",
  },
  {
    title: "Cooking time has to be honest",
    body:
      "A common complaint in meal kit reviews is that the “30 minute” recipe took an hour. West African cooking often involves a long simmer. Hiding that would win the sign-up and lose the second box, so time had to be stated plainly from the start.",
  },
];

export const oldFunnel: Funnel = {
  durationLabel: "7 steps · about 4 minutes",
  steps: [
    { n: "", label: "Postcode", isNew: false },
    { n: "01", label: "Meal preferences", isNew: false },
    { n: "02", label: "Dietary preferences", isNew: false },
    { n: "03", label: "Household size", isNew: false },
    { n: "04", label: "Recipes per week", isNew: false },
    { n: "05", label: "Create account", isNew: false },
    { n: "06", label: "Delivery details", isNew: false },
    { n: "07", label: "Payment", isNew: false },
  ],
  footnote:
    "The baseline I designed against: a generic meal kit sign-up in the shape most UK services use. Fast, but it learns almost nothing about how you eat before it shows you a price.",
};

export const newFunnel: Funnel = {
  durationLabel: "11 steps + checkout · about 6 minutes",
  steps: [
    { n: "", label: "Postcode (in area, or join the waitlist)", isNew: false },
    { n: "01", label: "Who’s cooking?", isNew: true },
    { n: "02", label: "Which kitchen?", isNew: true },
    { n: "03", label: "Dishes you miss", isNew: true },
    { n: "04", label: "How hot?", isNew: true },
    { n: "05", label: "Ingredients to skip", isNew: true },
    { n: "06", label: "Swallow & staples", isNew: true },
    { n: "07", label: "Dietary needs", isNew: false },
    { n: "08", label: "How often you cook", isNew: false },
    { n: "09", label: "Who’s at the table?", isNew: false },
    { n: "10", label: "Your taste profile", isNew: true },
    { n: "11", label: "Your box", isNew: false },
    { n: "", label: "Create account, delivery, payment", isNew: false },
  ],
  footnote:
    "Step 01 branches the copy for every step after it. The questions stay the same; the way they are asked changes depending on whether you grew up with this food or are new to it.",
};

export const testing =
  "Adding four minutes of questions to a sign-up goes against most of what I’ve learned in fintech onboarding, so I had to be able to defend it. The bet is that each question visibly changes the box, and the taste profile at step 10 shows that payoff before any payment details. This is still a hypothesis, so the next step is a proper test: an unmoderated prototype study with 6 to 8 people, split between the diaspora and curious cooks, comparing the old and new flows on time on task, a comprehension check on heat and price, and a simple “would you pay £17.47 for this first box?” question at the end.";

export const sections: Section[] = [
  {
    key: "taste",
    title: "Make it taste like home",
    kicker: "Imagery",
    body: [
      "The baseline flow was all text and radio buttons. By the fourth question it felt like a form, and food should never feel like a form. I replaced lists with photography wherever the answer was a dish: step 03 is a grid of plates rather than a list of names, and the kitchen step uses a single photo per region.",
      "The photos are close, warm and slightly messy. A ladle in a pot of egusi, plantain still glossy from the pan. I avoided styled overhead shots on white because they read as a supermarket ready meal, which is the exact thing the homesick cook is trying to get away from.",
      "Each grid shows six dishes at most, so the photos stay large enough to recognise at a glance. For someone who grew up with the food, recognition does more than any description.",
    ],
  },
  {
    key: "branch",
    title: "Two cooks, one funnel",
    kicker: "The branch at step 01",
    body: [
      "The first question is simple: did you grow up with this food, or are you new to it? Everything after it is the same set of questions, but the voice changes. I wanted one funnel to maintain, not two, so the branch only swaps copy and a few defaults.",
      "If you grew up with it, the app speaks like someone from home. Step 03 asks “Which dishes do you miss?” and uses the names you’d use, like efo riro and ayamase. If you’re new to it, the same step asks “Which of these look good?” and every dish has a one-line description underneath, so you aren’t choosing blind.",
      "Defaults change too. New cooks start at the second heat level and see swallow explained in a sentence. Homesick cooks start at the third and are never told what fufu is.",
    ],
  },
  {
    key: "heat",
    title: "Setting the heat",
    kicker: "Expectations before the first box",
    body: [
      "Heat was the one place where a wrong guess ruins the meal for everyone at the table. A slider from mild to hot means nothing if you’ve never cooked with scotch bonnet, so each of the four levels comes with a reference you already know.",
      "For homesick cooks the references are from home: gentle, party jollof, suya spot and full ata rodo. For newcomers they are borrowed from the British curry house: milder than a korma, about a tikka masala, about a madras, hotter than a vindaloo. Same four levels, different anchors.",
      "The safety net is the pepper pack. Every box arrives with a small chilled pack of blended pepper, so the recipe is cooked at a lower base and heat is added at the table. The heat step tells you this, which takes the pressure off getting the choice exactly right.",
    ],
  },
  {
    key: "ingredients",
    title: "The hard-to-find ingredients",
    kicker: "Value at the moment of assurance",
    body: [
      "Everything in the desk research pointed the same way: the ingredients are what people would pay for. So the taste profile at step 10 doesn’t just summarise your answers. Under each of your three suggested recipes, it lists the one or two ingredients that are hardest to buy in the UK, like iru for the efo riro or ground crayfish for the egusi.",
      "This is the moment right before the price appears, and it is where I wanted the value to land. You see what you’d have had to hunt down yourself, already portioned for two. It answers “why not just cook it myself?” without saying it.",
    ],
  },
  {
    key: "table",
    title: "Same table, every household",
    kicker: "Inclusivity",
    body: [
      "The baseline household step used a row of stock family photos. They make assumptions about who lives together and what they look like, and they invite people to pick the photo that looks like them rather than the number that describes them.",
      "The new step shows hands reaching into a shared bowl, two pairs or four, with a toggle for whether children eat with you. Hands show how many are eating without saying who they are. Flatmates, couples, a parent and child and a big Sunday table all fit the same picture.",
    ],
  },
  {
    key: "time",
    title: "Honest about time",
    kicker: "Cooking frequency",
    body: [
      "Step 08 asks how often you cook, then tells you what that means in practice. Each option shows an honest time per recipe: most Ọjà recipes take 35 to 50 minutes, and a few slow ones like ofada stew take over an hour.",
      "If you say you cook twice a week on weeknights, the plan leans towards faster dishes like red red and jollof spaghetti, and flags slower ones as weekend cooks. I would rather lose a sign-up here than have someone open their first box on a Tuesday night and realise it’s a 90 minute job.",
    ],
  },
];

export const beforeAfter: BeforeAfterPair[] = [
  {
    key: "dishes",
    title: "From a checklist to dishes you recognise",
    beforeId: "before-meal-prefs",
    afterId: "taste-dishes",
    caption:
      "The old step asked you to tick cuisine types and eating habits. The new one shows the actual dishes, so you choose with your eyes and the box starts from food you already want.",
  },
  {
    key: "dietary",
    title: "Dietary needs that fit the cuisine",
    beforeId: "before-dietary",
    afterId: "kitchen-dietary",
    caption:
      "Generic options like low carb and calorie smart are swapped for the ones that matter here, including halal and no pork. Ingredient skips like stockfish and offal have their own step before this one.",
  },
  {
    key: "household",
    title: "Hands, not faces",
    beforeId: "before-household",
    afterId: "kitchen-table",
    caption:
      "Stock family photos invite people to pick a picture that looks like them. Hands around a shared bowl show the number without assuming who is at the table.",
  },
  {
    key: "frequency",
    title: "Recipes per week, with the time attached",
    beforeId: "before-frequency",
    afterId: "kitchen-frequency",
    caption:
      "The old step was a number picker. The new one asks how often you really cook and shows what each choice means in minutes, so the plan fits your week.",
  },
  {
    key: "profile",
    title: "From a loading screen to a payoff",
    beforeId: "before-saving",
    afterId: "plan-profile",
    caption:
      "The baseline showed a spinner that said it was saving your goals. The new step shows your taste profile, three recipes picked for you and the hard-to-find ingredients that come with them.",
  },
];

export const decisions: Decision[] = [
  {
    title: "A longer funnel, on purpose",
    body:
      "Eleven steps instead of seven. Each new step earns its place by changing the box in a way you can see at step 10. If a question doesn’t change the box, it doesn’t go in.",
  },
  {
    title: "Branch the voice, not the flow",
    body:
      "One set of screens with two sets of copy and defaults. It keeps the product honest and the build cheap, and it means insights from one group improve the screens for the other.",
  },
  {
    title: "Heat references people already know",
    body:
      "Four levels anchored to familiar food, with a pepper pack in every box so the final call happens at the table rather than in the sign-up.",
  },
  {
    title: "Show the value before the price",
    body:
      "The taste profile names the hard-to-find ingredients in your first three recipes immediately before the plan builder shows £4.99 a serving.",
  },
  {
    title: "Ask about time, then respect the answer",
    body:
      "Cooking frequency shapes which recipes you’re shown first, and every recipe states a realistic time, including the slow ones.",
  },
];

export const measure: string[] = [
  "Step-by-step drop-off, especially at steps 03 to 06 where the new questions live. If one step loses more than 5% of people on its own, it gets cut or merged.",
  "Sign-up completion against the 7-step baseline, split by branch. I’d expect newcomers to drop off more, and want to know by how much.",
  "Second-box retention, and the skip rate in weeks two to four. This is the real test of whether the first box kept its promise.",
  "Recipe ratings that mention heat, time or authenticity, tagged by hand at first. They tell me which of the funnel’s promises are holding up.",
  "How often the pepper pack is used in full, half or not at all, via a one-tap question after cooking.",
];

export const next: NextTest[] = [
  {
    title: "Can the branch be inferred?",
    body:
      "Test whether the dish grid alone can tell a homesick cook from a curious one, which would let me remove step 01 and save a question without losing the voice.",
  },
  {
    title: "Heat references for second-generation cooks",
    body:
      "People who grew up in the UK with Nigerian parents may sit between the two branches. I’d test a mixed set of heat references with them specifically.",
  },
  {
    title: "Taste profile before or after the postcode?",
    body:
      "Showing the payoff earlier might help people outside the launch cities join the waitlist with more intent. Worth an A/B test once there is traffic to test with.",
  },
];
