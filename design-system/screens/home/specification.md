# Home Dashboard Specification

Status: owner-approved interactive preview ([preview](../../../previews/home.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css)). Built from the owner-supplied visual direction ([Home artwork](../../../assets/reference/Smashi_Dashboard_Approved_Official_Logo.png)), the existing mobile dashboard layout ([`home.jpg`](../../../assets/reference/Pages/home.jpg)), and owner review decisions recorded on 2026-11-22.

> This specification defines presentation and structure only. Authentication, authorization, data reads, routing, and training logic remain owned by `badminton-web` and `badminton-mobile`.

## Shared tab shell established on Home

Home establishes the common shell reused across root player tabs (`Home`, `Calendar`, `Profile`):

1. **Fixed Smashi theme:** Single appearance across web and mobile using only the six approved brand colors (`#0C2747` Navy, `#066B6E` Deep Teal, `#14B8A6` Teal, `#8FE9D1` Mint, `#F7FAF9` Off White, `#F3EAD7` Warm Sand) and translucency/blends derived from them. Ignore OS Light/Dark settings.
2. **Static backdrop and adjustable halo:** Solid Navy `#0C2747` canvas with an upper-right Deep Teal / Teal radial halo and static decorative arcs (`static-background.md`). Zero motion on the backdrop.
3. **Decoupled header shuttlecock asset:** [`shuttlecock-hero.png`](../../../previews/home-assets/shuttlecock-hero.png) is a separate transparent overlay positioned inside the upper-right decorative area without shifting text, buttons, or cards. Removing or hiding it on any other screen must not affect surrounding layout geometry. On narrow screens (`<= 355px`), it reduces scale and opacity so greeting text remains unobstructed. *(Note: generated preview asset replacing mockup crop; confirm final asset approval during Home review.)*
4. **Top bar:**
   - **Left:** Horizontal Smashi brand lockup using [`Smashi-logo.png`](../../../assets/brand/owner-reference/Smashi-logo.png) (`height: 36`, `width: auto`, no crop/recolor) + Montserrat `Smashi` wordmark (placeholder preview wordmark until vector wordmark art is supplied; no tagline on interior screens).
   - **Right:** `44 × 44` minimum glass Notification icon button (`bell`) with an unread Mint badge dot shown **only** when unread notifications > 0.
5. **Navigation & Web Admin isolation:**
   - **Mobile (`< 840px` / native):** Persistent floating stadium-pill bottom dock (`border-radius: 999px`, translucent Deep Teal / Navy glass with subtle Mint hairline rim) containing `Home`, `Calendar`, and `Profile` using Lucide `home`, `calendar`, and `user` (`24 px` icons; Off White icons/labels for inactive tabs, Mint icon + borderless glowing Teal capsule for active tab), safe-area bottom clearance, and scroll padding so bottom cards are never obscured. The active tab pill reuses the subtle single-pass left-to-right Off White hover light sweep (`850 ms` ease-out on fine pointers only; excluded on touch and with reduced motion).
   - **Web Desktop (`>= 840px`):** Horizontal top navigation bar (`Home`, `Calendar`, `Profile`, with the same fine-pointer hover sweep on the active tab) replaces the mobile dock; cards arrange into a balanced 2-column responsive grid (`minmax(0, 1.05fr)` primary column, `minmax(0, 0.95fr)` activity feed column).
   - **Web Admin:** Conditional `Admin` link (`shield` icon, Warm Sand pill treatment) rendered **only** when the authenticated user has Admin access on web, visually isolated from player navigation and never modifying `--admin-*` surfaces.

## Home sections, content density & data rules

| Section | Content & Visual Structure | Empty / Missing State Rule |
| --- | --- | --- |
| **Greeting** | Time-of-day Lucide icon (`moon` evening, `sun` morning/afternoon), `Good [Morning/Afternoon/Evening],` + italicized Mint user name (`Arash!`), vertical Teal→Mint accent bar + `I am here to help you build today’s training.` | Fallback smoothly if display name is missing (`Good Evening!`) and wrap cleanly for long names. |
| **Design a Training** | Full-width glass hero CTA card (`layers` Mint icon, title, subtitle, `Teal → Mint` arrow pill with Navy `arrow-right` icon and single 850 ms fine-pointer hover sheen). One single interactive target (no nested split tap targets). | Always visible. **Platform parity:** Mobile opens the native training wizard; Web preserves existing mobile-handoff behavior/copy without inventing client-side session generation. |
| **Upcoming / Running Training** | Two-zone glass card that renders either an **Upcoming** session or transitions cleanly into a **Running (`In Progress`)** card when an activity has already started: **Upcoming** shows `calendar` eyebrow + `Today / time / court`; **In Progress** adds a subtle `3.5 px` Mint left accent strip, live pulsing Mint dot + `In Progress` pill, `timer` elapsed counter (`18:42 elapsed`, tabular numerals), `Started 17:00 • Court 2` metadata, a slim `5 px` `Teal → Mint` drill progress bar (`Drill 3 of 6 • 50%`), and a crisp `Resume` pill (`play` icon) below the participant stack. Each registered participant avatar links independently to that player's profile (excluding `+1`) without nesting `<a>` tags. Stacks vertically below `375px` or large text settings. | **Hidden completely** when no upcoming or active session is scheduled. |
| **Weekly Progress** | `chart-no-axes-column` icon + `Weekly Progress` + `X of Y sessions` (`tabular-nums`), horizontal progress track (`Teal → Mint` fill computed mathematically as `clamp(done / goal, 0, 1)`), remaining count note. | Always visible. When `done === 0`, bar is `0%` (`0 of 5 sessions`); if no weekly goal is configured, display a neutral target-unset state without dividing by zero. |
| **AI Insights** | Glass card with Mint `brain` icon, `AI Insights` heading, insight copy, and `chevron-right`. Links to Learning / Insights details. | **Hidden completely** whenever no verified real insight payload exists (including on Web if no independent insight feed exists). Never render hardcoded or fabricated insight copy. |
| **Recent Sessions** | **Collapsible summary accordion card** (expanded by default: `history` icon, `Recent Sessions`, summary count & most recent date, chevron; users can collapse/expand in place). Shows detailed session cards from `home.jpg` (`Completed`, `GROUP` / `Hosted by ...` chips, date/time/planned-vs-actual duration, `28 px` participant avatars + player names, `circle-check`) plus a `Calendar` action link. Each registered participant avatar and player name links independently to that player's profile (`You` → own Profile, friend → friend profile; unlinked guest labels like `(+1 guest)` remain plain text). | Replaces the accordion with a non-expanding empty summary card (`No completed trainings yet` + `Calendar` link). |
| **Friends Activity** | **Collapsible summary accordion card** (expanded by default: `users` icon, `Friends Activity`, latest actor/time summary, optional `Group` outline pill when latest is group, chevron; users can collapse/expand in place). Shows permitted friend activity cards (avatar stack, linked actor names + session title linking into [`View Training`](../view-training/specification.md), `GROUP` pill when group, timestamp, `chevron-right`) plus a `Friends` action link. Each actor avatar and name links independently to that player's profile. | Replaces the accordion with a non-expanding empty summary card (`No friend activity yet` + `Friends` link) respecting friend/privacy permissions. Missing presence is never labeled as offline. |

## Lucide icon mapping

All general UI icons on Home use unmodified geometry from `lucide-static@1.77.0` (`previews/icons/lucide/`):

- **Header & Navigation:** `bell`, `home`, `calendar`, `user`, `shield`
- **Greeting & Cards:** `moon`, `sun`, `layers`, `arrow-right`, `clock`, `map-pin`, `timer`, `play`, `users`, `chart-no-axes-column`, `brain`, `history`, `circle-check`, `chevron-right`

## Consumer boundaries & pending items

- **badminton-web:** Keep `useAuthGate("app")`, Tailwind 4 `@theme inline` scoped variables (`--admin-*` untouched), existing `60` training reads / `show 5` and `8` friends / `show 5` bounds, and existing mobile-handoff behavior for `Design a Training`. Do not render synthetic insight strings.
- **badminton-mobile:** Keep Expo Router paths, native text scaling, safe-area insets, and React Native SVG Lucide adaptation; touch feedback uses pressed states rather than web hover sheen.
- **Consumer QA & remaining notes:** Consumer builds must still run full WCAG / native screen-reader QA across the generated standalone `shuttlecock-hero.png` asset, expanded-by-default collapsible accordion cards (`Recent Sessions` / `Friends Activity`), active navigation pill hover sweep, clickable participant profile links, Warm Sand `Hosted by` pill pairing, and Desktop 2-column grid.
