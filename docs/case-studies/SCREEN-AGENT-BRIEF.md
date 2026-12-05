# Brief for screen-designer agents

You design and build a set of iPhone screens, in code, for a concept app in Femi Jimoh's portfolio. They are shown inside an iPhone frame on a case-study page modelled on christinegu.com/hellofresh, next to real apps like HelloFresh and Strava, so they must look shippable: a senior designer at a top consumer company should not be able to tell they weren't made in Figma by a pro.

## Read first (in this order)
1. `docs/case-studies/DESIGN.md` — the charter. Non-negotiable.
2. `docs/case-studies/<app>-SPEC.md` — product, facts, funnel, which screens are yours.
3. `docs/case-studies/<app>-copy.md` — microcopy for your screens (if it exists; if it doesn't yet, write sensible copy following the spec and charter).
4. `docs/case-studies/research/<app>-references.md` — Mobbin references and takeaways for your screens. Use the Mobbin MCP tools yourself for 2–3 extra looks if useful (`ToolSearch` "select:mcp__d665e611-9519-4503-aeab-0a92bc273c2c__search_screens"; platform ios; output_destination code).
5. `components/<app>/tokens.ts`, `components/<app>/ui.tsx`, `components/<app>/Brand.tsx`, `components/cs/Phone.tsx`, `components/cs/types.ts`.
6. The exemplar screen: Ọjà `components/oja/screens/taste.tsx` (WhosCooking) / Sooner `components/sooner/screens/referral.tsx` (HowAreYou). Match its structure and finish.
7. Photos: `public/<app>/photos/manifest.json`. Use only files listed there. Reference them as `photo("file.jpg")` from ui.tsx.

## Rules
- Write ONLY your own screen file(s) named in your task. You may ADD new primitives to `components/<app>/ui.tsx` at the END of the file in a clearly commented block `/* ── added by <your role> ── */` if a primitive is genuinely reusable; never modify existing primitives (other agents depend on them). Prefer composing what exists.
- Each screen is a component rendered on a 390×844 canvas. Use `<Screen>` as the root. Keep content within the safe areas (Screen handles it). Nothing may overflow or get clipped awkwardly; if the content doesn't fit, cut content, don't shrink type below the scale.
- Export `screens: ScreenDef[]` with stable ids (prefix given in your task), clear titles (e.g. "04 How hot"), correct `tone` ("dark" status bar on light backgrounds, "light" on dark/photo backgrounds) and `bg`.
- Interactive state is static: show one realistic selected state per screen (the example user's choices), e.g. for Sooner, Margaret (67, Leeds, knee replacement); for Ọjà a homesick Nigerian cook in Peckham, London, SE15, household of 2.
- Show realistic system details where they belong: keyboard on a text-entry screen (draw a believable iOS keyboard with a component if you need one, add it to ui.tsx as a reusable `Keyboard` if none exists), a sheet with grabber, a toast, etc. Not every screen.
- Every image: `{/* eslint-disable-next-line @next/next/no-img-element */}` then `<img ... style={{ objectFit: "cover" }} alt="" />`. ui.tsx already disables that rule file-wide for its own images.
- No emoji. Icons from `lucide-react` with `strokeWidth={1.75}`. Check an icon name exists in node_modules/lucide-react before using it (`ls node_modules/lucide-react/dist/esm/icons | grep "^<name>.mjs"`).
- Apostrophes in JSX text: use `&rsquo;` (lint rule react/no-unescaped-entities).

## Verify (required)
- Dev server is ALREADY running at http://localhost:3000. Do not start another, do not run `next build`.
- Preview at `http://localhost:3000/lab/<app>?id=<screen-id>` (single screen, 1:1) or `/lab/<app>` (all). Use the built-in browser tools (`mcp__Claude_Browser__navigate`, `mcp__Claude_Browser__computer` with `screenshot` / `zoom`) to look at EVERY screen you make, compare against the references and the exemplar, and iterate at least twice per screen on spacing, hierarchy and alignment. Open your own browser tab with `mcp__Claude_Browser__tabs_create` so you don't fight other agents for the same tab, and pass its tabId.
- Run `npx tsc --noEmit -p .` and `npx eslint <your files>` from the repo root and fix everything in your files.

## Final reply
Five lines max: screen ids built, any primitives you added to ui.tsx, anything you couldn't do.
