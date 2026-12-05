# Design charter: Ọjà and Sooner case studies

Every agent working on these two case studies follows this file. If something here conflicts with your taste, this file wins. The goal is that every screen looks like it came from the same designer on the same afternoon.

## What "good looking" means here

1. **One idea per screen.** One question, one headline, one primary action. If a screen needs two headlines, it is two screens.
2. **Real content, never placeholder.** Real dish names, real prices in GBP, real distances, real times. No lorem ipsum, no "John Doe", no "Item 1".
3. **Real photography only.** Food and people come from the curated Unsplash photos in `public/<app>/photos/` (see `manifest.json`). Never generate images, never use emoji as illustration, never use stock-looking 3D blobs or gradient orbs. Icons come from `lucide-react` only, at `strokeWidth={1.75}`.
4. **A strict grid.** Screens are 390 × 844 pt. 20 pt side gutters. 8 pt spacing scale (4, 8, 12, 16, 20, 24, 32, 40, 48). Nothing is placed by eye.
5. **Type does the work.** Each app has one display face and one text face (see its `tokens.ts`). Headlines are big and tight; body copy is 15–16 pt with 1.4 line height. Never more than three type sizes on one screen besides the status bar.
6. **Colour is a signal, not decoration.** Each app has one accent. The accent marks the selected state and the primary action, nothing else. Everything else is ink on surface.
7. **Selected states are obvious.** Selected = accent border 2 pt + accent tint fill + check badge. Unselected = hairline border. Same everywhere.
8. **The primary action lives at the bottom.** A full-width button, 56 pt tall, sitting 34 pt above the home indicator, with a progress indicator at the top of every funnel step.
9. **Copy sounds like a person.** Short, specific, warm. Sentence case. No exclamation marks except on genuine celebration screens. No "Unlock your potential", no "Seamless", no "Elevate".
10. **Accessible.** Text contrast at least 4.5:1, tap targets at least 44 pt, never colour alone to show state.

## Build rules

- Screens are React components rendered inside `<Phone>` from `components/cs/Phone.tsx`. A screen renders at exactly 390 × 844 and must not overflow.
- Use only the primitives in `components/<app>/ui.tsx` and tokens in `components/<app>/tokens.ts`. If you need a new primitive, add it to `ui.tsx` so others can reuse it; don't inline a one-off variant of an existing one.
- Use inline `style` or Tailwind classes, but colours, radii and fonts always come from tokens.
- Images: plain `<img>` with `objectFit: "cover"` from `/<app>/photos/...`. Add `{/* eslint-disable-next-line @next/next/no-img-element */}` above each.
- Every screen file exports named components and registers them in `components/<app>/screens/index.tsx`.
- Preview everything at `http://localhost:3000/lab/<app>` while you work.

## Case study page (Christine Gu's layout, our content)

Reference: christinegu.com/hellofresh. Structure we follow:

1. Title row: product name left, year right, large serif-ish display.
2. Hero band: full-width brand colour panel with three phones.
3. Context grid: big statement left (with tiny inline icons), Role + Results right. Hairline rules frame the page.
4. Legacy approach: a funnel diagram (entry → branch → numbered steps) for the old flow, then the new flow with "(new)" tags.
5. Testing concepts paragraph.
6. Before / After pairs: neutral panel left with "Before" chip, brand colour panel right with "After" chip, one phone each.
7. Long-form sections: title left, paragraph right.
8. Results: three big numbers. For concepts these are **targets**, labelled as targets. Never present invented numbers as shipped results.
9. Interested in more: links to other case studies.
