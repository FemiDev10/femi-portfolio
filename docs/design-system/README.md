# The system, learned from references

> **Revision, 18 Dec 2026 (second): colour by job.** For Last Things this section overrides the older rules below on weight, colour, cards and typeface.
>
> | Rule | Where it came from |
> |---|---|
> | **One hue per job**, poured in from the screen edge (`field.tsx`): certificate orange, payments blue, funeral rose, probate teal. The person who died has their own. No violet. | Fuse's key setup, Timeleft's event colours |
> | Text stays ink on every hue. `muted` is ink at 64%, so it tints with the colour behind it. | our contrast rule |
> | The question sits high, in the colour. Answers sit low, by the thumb. **The open answer is big; the rest fold to one line** (`Steps`). | Fuse |
> | Figures and titles are bold (700), row names 600. Pence are half strength from 28pt up. | Fuse, both wallet recordings |
> | No boxes round rows. One thing per screen may sit on ink: the sheet or the payment. | wallet recording |
> | Money is an object: pull a payment off the account and it necks and snaps (`pull.tsx`). A tap does the same. | wallet recording, inverted from merge to split |
> | Cards are blank colour until they reach the middle, then number, title and text arrive in that order (`JobCard`). | Stoic |
> | Cause of death is covered until you rub it clear (`RubReveal`). "Show" does the same without the gesture. | Muse's scratch code |
> | Company colours and relatives' faces are the only other colour. The person who died never has a photo. | theme 2 |
> | Typeface is Hanken Grotesk. | replaces Atkinson Hyperlegible Next |

One visual system for every app screen in the portfolio's case studies. It is built from the reference shots in `refs/`, and it grows each time a new reference is added: study it, write down what it does here, then change the tokens, never single screens.

## The references so far

| File | What it is | What it teaches |
|---|---|---|
| `wallet-home.png` | A crypto wallet's home (Freighter, dark) | Regular-weight balance, four action tiles, quiet list |
| `sheet-detail.jpg` | The same wallet, a transaction opened as a sheet | Grouped cards, label-left value-right rows, one light button |
| `confirm-swap.jpg`, `confirm-dapp.jpg` | Confirming a swap and a third-party request | From → to with a small connector, Cancel / Confirm pair, coloured money only for in/out |
| `confirm-error.jpg` | The same sheet when something can't be checked | Errors are a muted row in the same group, not a red banner |
| `floating-card.jpg` | An app detail as a floating card over a dimmed list | A sheet inset from every edge, two-column facts, a plain paragraph |
| `map-checkin.webp` | A light map app's check-in card | Floating white controls, a big bold place name, one black action |

The wallet shots carry most of the system. The map app adds the light-mode, "one big decision" moment.

## The mood in one line

Quiet, low-contrast and unhurried. Nothing shouts: weight stays light, colour appears only when money moves or something finishes, and every detail sits in a grouped card you could read at 2am.

## What they did, and what we take

### 1. Type
- **Observed:** a neutral grotesque. The wallet uses Inter and the map app uses SF Pro. The striking part is the **weight, not the face**: the $3,443.66 balance is **regular (400)** at about 40pt, transaction titles ("Sent XLM") are regular 17, and labels are regular grey. Only buttons and the map app's place name are semibold or bold.
- **We take:**
  - **Weight 400 for amounts and titles**, 500 for row values, and 600 only on buttons.
  - Bold appears once per screen at most, on a single decision headline (the map card's "Partners Coffee").
  - The typeface stays our own (Atkinson Hyperlegible Next), because the references' faces are the default ones.
- **Scale:**

  | Role | Size / line height | Weight |
  |---|---|---|
  | Balance | 44/48 | 400, tracking −0.02em |
  | Decision headline | 28/34 | 700, once per screen |
  | Sheet title | 17/22 | 400 |
  | Row value | 17/22 | 400 |
  | Label | 15/20 | 400, muted |
  | Meta | 13/18 | 400, muted |
  | Button | 16 | 600 |

### 2. Colour
- **Observed:**
  - The wallet is dark, with three greys stacked as depth: page ≈ #121212, sheet ≈ #1C1C1C, group ≈ #262626.
  - The text is white, or grey at about 60%.
  - Colour appears in only four places:
    - green "Success" and "+30.20"
    - red "−100.00"
    - a violet accent on the action-tile icons and the "Transaction details" link
    - the token logos themselves
  - The map app is white, with a black button and green only on the "likes" count.
- **We take:** depth comes from **surface steps, not borders or shadows**. Colour has meaning and nothing else:

  | Token | Dark | Light | Meaning |
  |---|---|---|---|
  | `page` | #111214 | #FFFFFF | background |
  | `sheet` | #1B1C1F | #FFFFFF | sheets (separated in light mode by the scrim) |
  | `group` | #111214 | #FFFFFF | grouped rows: the page colour plus a hairline `edge` (#E8E8E8 light, white 12% dark). No grey fills. |
  | `line` | rgba(255,255,255,.08) | rgba(0,0,0,.07) | inset dividers inside a group |
  | `text` | #F4F4F5 | #111214 | values and titles |
  | `muted` | rgba(244,244,245,.56) | #6E6F76 | labels, meta |
  | `accent` | = text | = text | dropped. Links are ink with a dotted underline; tile icons are ink. |
  | `in` | #4CC38A | #1F7A4D | money in, done |
  | `out` | #F07A6E | #B4402F | money out, never a warning |
  | `button` | #E8E8EA on dark text | #111214 on white text | the one action |

  Rule: if a colour can't be named in one word from this table, it doesn't go in.

### 3. Shape
- **Observed:**
  - Pills only on buttons and the small "Show all" / "Open" chips.
  - Groups r16. Action tiles r12. Sheets r28 at the top, or r32 on every corner when floating (Discover).
  - Logos and avatars are round, 40pt.
  - Dividers are inset to the text, and there are no shadows in dark mode.
  - In light mode (the map app), the floating controls have one soft shadow.
- **We take:**

  | Element | Radius | Notes |
  |---|---|---|
  | Group | 16 | |
  | Tile | 12 | |
  | Docked sheet | 28 top | |
  | Floating sheet | 32 all, inset 16 | |
  | Button | 999 (pill) | height 52 |
  | Chip | 999 | height 32 |
  | Avatar | round | 40 |

  Shadow only on floating controls in light mode: `0 4px 16px rgba(0,0,0,.08)`.

### 4. Components
- **Balance block:** centred account name with a copy icon, then the regular-weight amount, then four equal **action tiles** (icon in the accent above a 13pt label, `group` fill).
- **List row:**
  - Left: 40 round logo, title 17, meta 13 muted.
  - Right: value 17, change 13 in `in` / `out`.
  - No dividers between rows. Rows are 64 high.
- **Section header:** title 20 regular, with a 28 round "…" button on the right.
- **Sheet header:** 44 logo, title 17, meta 13 muted with a 14 status icon in front ("↑ Apr 8, 2024 · 2:33pm").
- **Amount group:**
  - One group holds *from*, a tiny double-chevron connector, then *to*.
  - Each amount sits in 17 regular, with its worth in 13 muted underneath.
- **Detail group:**
  - Rows with a 16 line icon and a label on the left, the value on the right, and inset dividers.
  - Long values truncate with an ellipsis.
  - A copy icon sits before any value you might paste.
- **Link row:** a group with a list icon and accent text ("Transaction details"), the only accent text on a screen.
- **Muted error row:** the same group, with an icon and a muted sentence ("Unable to simulate transaction"). No red, no banner.
- **Button pair:** Cancel (outlined pill) and Confirm (filled pill with a Face ID glyph), at equal widths. An optional 52 round icon button for settings goes on the left.
- **Single action:** a full-width filled pill, with a ↗ glyph when it leaves the app ("View on stellar.expert ↗").
- **Floating card:**
  - Inset sheet over a 60% dimmed list.
  - Header row: logo, title, small "Open" pill.
  - Then a divider, two-column facts (label 13 muted over value 17 with a small icon), and a plain paragraph.
- **Tab bar:** three icons with no labels, the active one sitting in a `group` pill.

### 5. Copy
- **Observed:**
  - Plain, short and literal: "You are sending", "You are swapping", "Confirm Transaction", "Show all", "Open", "Check in".
  - Status is one word ("Success").
  - Errors say what couldn't happen ("Unable to simulate transaction"), not what went wrong in general.
- **We take:**
  - A sheet opens with **"You are …"** to state the action back to the person.
  - One-word status.
  - Errors name the thing that failed.
  - Buttons are one or two words.
  - UK English, sentence case. "Confirm Transaction" becomes "Confirm payment".

### 6. Motion (from the videos)
- **Sheets:** they rise from the bottom over a dimming list (the list fades to about 40%), and their height **morphs** to fit the new content instead of re-entering.
- **Changing state** (sending → swapping): the content **cross-fades in place** with a slight blur, and the group heights glide.
- **Floating card:** scales up from about 0.96 with a fade, not sliding.
- **Tokens:** sheet 420ms on the drawer curve `cubic-bezier(.32,.72,0,1)`. Content cross-fade 200ms ease-out. Height 300ms ease-in-out. Card 250ms ease-out from scale .96.

## Overrides per project
- **Last Things** (bereavement): money out keeps its minus sign but stays in `text`, never red. A funeral payment shown in red reads as a warning. Typeface is Atkinson Hyperlegible Next with proportional figures (its tabular figures are slab-footed).

## What this system is not
- No bold everywhere. Regular weight is the signature.
- No grey fills. A hairline edge does the work (revised after studying ch.sh's light work, Snack's stats cards).
- No coloured backgrounds, gradients or glows.
- No uppercase labels, eyebrows or middot strings, except the one date-and-time meta line.

## Open questions for the next references
- Light mode is thin so far (one map shot). A light money screen would confirm the `group` grey and the button colour.
- No onboarding or empty states yet.
- No large display moments beyond the balance.


## Revision, 17 Dec 2026: learned from ch.sh

The designer's own site and light work (Snack lists and stats, Stellar Lab) showed what the dark wallet hid:
- **Surfaces:** white, with a 1px neutral-200 edge and a barely-there shadow. Grey is a track or a disabled state, never a card.
- **Links:** ink, dotted underline in neutral-300, 4px offset. No accent colour.
- **Breadcrumbs** for place ("Help / Someone has died"), muted with a light slash.
- **Motion carries content:** every project is shown as a short looping video in a phone frame. In Last Things that became things that play on their own: the name typed into the field, the payee details typed in and checked, the paid mark drawn, the payment's journey filling in.
- **Gestures:** cards swipe sideways (Next up), payment rows swipe left to reveal Stop, the sheet drags down. Each gesture has a tap equivalent.
- **Progress:** onboarding uses a four-segment stepper that fills as the screen arrives; home uses a seven-segment bar for the whole job.

## Revision, 18 Dec 2026: one header, any relationship, three made pieces

**Header.** Every screen uses `Bar` in `screens.tsx`: 62pt tall from the safe area, 40pt buttons sitting 22pt under the island, title 17/22 centred on one line. Content starts 12pt below it (`TOP`). Nothing else may draw its own header. A second line of text never goes in the bar.

**Who died.** Never write "dad", "his" or a name into a screen. Write `{his}`, `{him}`, `{name}`, `{sorry}`, `{grant}`, `{role}` and let `people.ts` fill them in. The relationship also sets who can apply without a will (Non-Contentious Probate Rules 1987, rule 22, England and Wales).

**Made for this project** (`craft.tsx`). Spend boldness here and keep the rest quiet.
- Year mark: one line per year lived, decades taller, shape seeded by the name, two colours per person. It is not a progress ring and must never fill or count down.
- Relation wheel: "My [word] has died." The sentence closes up around the word.
- Grant ruler: six weeks, a tick a day. Dragging past the grant opens the rest of the money. Replaces before/after cards.

**Case study page.** Colour fields with film grain behind phones (dusk, clay, rose, sage), whole phones shown, body in muted text with key phrases in ink.
