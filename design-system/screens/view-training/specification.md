# View Training Screen Specification

Status: owner-approved interactive preview ([preview](../../../previews/view-training.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css)). Built from the legacy training detail screens ([`View Training-1.jpg`](../../../assets/reference/Pages/View%20Training-1.jpg) and [`View Training-2.jpg`](../../../assets/reference/Pages/View%20Training-2.jpg)), connected session flows from Home and Design a Training, and owner design decisions recorded on 2026-11-22 / 2026-11-23.

> This specification defines presentation and structure only. Session persistence, video URLs, live badminton court engine rendering (`Demo` and `Step by step`), AI explanation copy, and feedback submission remain owned by `badminton-web` and `badminton-mobile`. **Training Invite** (`View Training-3.jpg`) is intentionally kept as a separate screen rather than merged into View Training.

## Shared design system & layout rules

1. **Fixed Smashi dark palette:** Uses only the six approved brand colors (`#0C2747` Navy, `#066B6E` Deep Teal, `#14B8A6` Teal, `#8FE9D1` Mint, `#F7FAF9` Off White, `#F3EAD7` Warm Sand) and derived translucencies/blends.
2. **Clean header glass pills (no corner diagonal ribbon):** Replaces the legacy diagonal `GROUP` corner ribbon with clean glass status & group pills (`Completed` / `Planned` + `GROUP` / `SOLO`) inside the session summary card, alongside the decoupled standalone 3D shuttlecock [`shuttlecock-hero.png`](../../../previews/home-assets/shuttlecock-hero.png) that can be hidden without layout shift.
3. **Interactive participant links & non-link guest text:** Registered participant avatars and names in `You trained with` and `Hosted by` link to individual player profiles using the shared z-lift / scale hover (no green/mint outline stroke), while guest counts such as `(+1 guest)` remain plain text.
4. **Mobile vs Web Desktop layout:**
   - **Mobile (`390px` / `320px`):** Single-column flow with a distraction-free top bar (`<` Back button with right-to-left sheen hover `smashi-sheen-rtl`, centered `View training` title, and Calendar shortcut icon) and no persistent bottom dock.
   - **Web Desktop (`>= 840px` / `1280px`):** Displays the shared top navigation bar (`Smashi`, `Home`, `Calendar`, `Profile`, plus conditional `Admin` pill when user has Admin access), a `Back` header row, and an interactive **2-column layout** (`minmax(0, 1.32fr)` left for session summary, `Why this training?`, phase accordions, and drill slots; `minmax(0, 0.88fr)` sticky right sidebar for `Drill completion` and `Feedback`).

## Page sections & media slot architecture

| Section | Visual & Interactive Rules | Consumer Integration Notes |
| --- | --- | --- |
| **Session Summary Card** | Status pill (`Completed` / `Planned`), `GROUP` / `SOLO` pill, session title, tabular timestamp (`Wed, Nov 18 · 12:00 · 99 min (90 min planned)`), metadata chips (`Hosted by`, location/court, shuttle mode, intensity), clickable participant links + plain-text guests, and `Mark session completed` / `Reopen as planned` status toggle. | Accepts entry from Home (`Recent Sessions` / `Upcoming`) and `Design a Training` (`?source=generated`). |
| **`Why this training?` Accordion** | Glass accordion (`sparkles` icon + Mint title + rotating chevron) containing the AI summary paragraph and `"I designed this training this way because:"` bullet points. | Expandable/collapsible cleanly on both Mobile and Web. |
| **Session Phases & Drill Cards** | Collapsible phase accordions (`WARM-UP`, `GAME PRACTICE` / `TECHNIQUE`, `FREE MATCH`, `COOL-DOWN`) showing planned vs actual minutes, `4 Players` + `Single/Multi Shuttle` meta chips, and numbered drill cards (`1`, `2`, ...) with `Demo` / `Step by step` segmented tabs. | Simple phases (`Warm-up`, `Free match`, `Cool-down`) render concise summary cards; drill phases embed the media/court slots below. |
| **`Demo` & `Step by step` Media Slots** | Clean `16:9` Deep Teal / Navy Smashi containers marking the exact placement for `Demo video slot` (`Play`/`Pause`, expand modal, progress bar) and `Court player slot` (`P1` Warm Sand / `P2` Mint position indicators, `maximize-2` expand modal, `Step X / 19 · loop on`, `Mute`, `Play all`, `Replay step`, `Prev`, `Next`, timeline slider, and scrollable/expandable `COURT DEMO SCRIPT`). | **Slot contract:** `badminton-web` and `badminton-mobile` replace the placeholder canvas inside `.vt-media-slot` and `.vt-court-slot` with their real drill video player and interactive court renderer. |
| **`Drill completion` Sidebar Card** | Lists each core drill with completion percentage (`100% (Completed)` / `50% (In progress)` / `0% (Planned)`), thin Mint progress bar, `Planned` vs `Actual` minutes, and interactive completion percentage (`0% / 50% / 100%`) + actual-minute `- / +` controls. | Updating drills recalculates total session completion live. |
| **`Feedback` Sidebar Card** | Displays AI adaptation prompts (`shorter drill blocks`, `repeat drill`, `group difficulty`, `movement focus`) with interactive option chips (`Yes`, `No`, `Not now`, `Too Easy`, `Balanced`, `Too Hard`, `Yes, adapt`, `Keep current`). | Active selection highlights in Mint/Teal and stores feedback locally in the preview state. |

## Icon mapping

- **Lucide (`previews/icons/lucide/`):** `home`, `calendar`, `user`, `users`, `shield`, `chevron-left`, `chevron-down`, `arrow-left`, `sparkles`, `circle-check`, `clock`, `check`, `map-pin`, `gauge`, `play`, `pause`, `rotate-ccw`, `skip-back`, `skip-forward`, `volume-2`, `volume-x`, `maximize-2`, `repeat`, `list-checks`, `message-square`, `x`
- **Custom badminton SVG (`previews/icons/custom/`):** `shuttlecock` (used in session & drill shuttle metadata)
