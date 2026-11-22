# Calendar Screen Specification

Status: owner-approved interactive preview ([preview](../../../previews/calendar.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css)). Built from the owner-supplied visual direction ([Calendar artwork](../../../assets/reference/smashi_badminton_calendar_dashboard.png)), legacy mobile flows ([`Calendar-1.jpg`](../../../assets/reference/Pages/Calendar-1.jpg), [`Calendar-2.jpg`](../../../assets/reference/Pages/Calendar-2.jpg), [`Calendar-3.jpg`](../../../assets/reference/Pages/Calendar-3.jpg)), and owner review decisions recorded on 2026-11-22.

> This specification defines presentation and structure only. Calendar queries, session/event persistence, reminders, authorization, and training creation logic remain owned by `badminton-web` and `badminton-mobile`.

## Shared tab shell & header rules

Calendar reuses the fixed dark Smashi tab shell established on Home:

1. **Fixed Smashi theme:** Six approved brand colors only (`#0C2747` Navy, `#066B6E` Deep Teal, `#14B8A6` Teal, `#8FE9D1` Mint, `#F7FAF9` Off White, `#F3EAD7` Warm Sand) and derived translucencies/blends.
2. **Static backdrop & decoupled shuttlecock:** Solid Navy canvas, upper-right Deep Teal / Teal halo, static decorative arcs, and standalone [`shuttlecock-hero.png`](../../../previews/home-assets/shuttlecock-hero.png) in the header area (removable per screen/narrow viewport without shifting layout).
3. **Top bar:**
   - **Left:** Horizontal Smashi brand lockup (`Smashi-logo.png` + `Smashi` wordmark linking to `Home`).
   - **Right:** **`+` (`plus`) Add Event icon button** (`44 × 44` minimum glass icon button with the Login-style `850 ms` fine-pointer light sweep on hover). Per owner direction, the Notification bell belongs exclusively on Home and is **not** rendered on Calendar.
4. **Navigation & Web Admin isolation:**
   - **Mobile (`< 840px` / native):** Persistent stadium-pill floating bottom dock (`Home` / `Calendar` active / `Profile`) with the glowing borderless Teal active capsule and single-pass fine-pointer light sheen.
   - **Web Desktop (`>= 840px`):** Horizontal top navigation (`Home` / `Calendar` active / `Profile`, plus conditional `Admin` pill when user has Admin access), arranging Calendar and Day Schedule side by side in a balanced 2-column layout (`minmax(0, 1.05fr)` calendar grid left, `minmax(0, 0.95fr)` schedule right).

## Calendar layout, legend & schedule structure

| Section | Visual & Interactive Rules | Empty / Zero-data Rule |
| --- | --- | --- |
| **Header & Legend** | `Calendar` page title, Teal→Mint vertical accent bar + subtitle (`Smashi sessions plus your notes — club, match, or training.`), and 4-dot legend (`Session` Teal, `Training note` Mint, `Club` Deep Teal with Mint hairline, `Match` Warm Sand). | Legend remains visible as a key even when zero events exist. |
| **Month Navigation & Grid** | **Monthly view only** (`<` previous month, `Today` button styled identically to `<` / `>` with `44 px` height and `14 px` radius, `Month Year` centered, `>` next month). Monday–Sunday 7-column grid with `44 px` minimum touch targets. **Today** uses a `2 px` Mint outline; **Selected** uses a Teal→Mint gradient tile with Navy bold numerals; dates with entries show up to 3 color-coded dots underneath. | Month grid remains interactive for adding new notes/events on any date. |
| **Schedule Header & Filter Tabs** | `Schedule — Weekday, Month Day` header reflecting the exact selected date (or `Upcoming Schedule` when `Upcoming` tab is active). Wrapping multi-row pill filter group (`All (N)`, `Training (N)`, `Notes (N)`, `Reminder (N)`, `Upcoming (N)`) so all 5 filter options remain directly visible and tappable on narrow mobile viewports (`390px` / `320px`) without horizontal clipping, collapsing into a single-row stadium bar on desktop. Counts and cards always reflect the true selected date (fixing historical mockup date mismatches). | Shows a dashed glass empty card (`No sessions or notes for [Date]`) with `+ Add event` and `Design training` action buttons (both featuring the `850 ms` fine-pointer hover sheen wave). |
| **Schedule Cards** | Clean glass cards with left `48 × 48` icon tile (`custom/shuttlecock` for Smashi training sessions, `bell` for reminders with a full-height curved `7 px` Mint crescent left accent matching the card's corner radius and subtle teal left glow, `notebook-pen` / `building-2` / `trophy` for personal Training note / Club / Match), title (`card-cover-link`), chips (`Completed`, `GROUP` / `Hosted by ...`, note type), date/time/court metadata, and trailing `chevron-right`. Detail actions (`View` / `Edit` / `Delete` for personal notes & reminders) live inside the detail view rather than crowding card rows. **Web (`badminton-web`):** read-only display with **no** `Design training` links/buttons and **no** swipe trays. | Never fabricate placeholder events when empty. |
| **Mobile Swipe-to-Reveal & `Design training` Action (`badminton-mobile` only)** | **Mobile only:** All calendar activity cards support a right-to-left horizontal swipe gesture revealing an underlying right-side action tray (`Design` + `Delete` on training/session/club/match/note cards; `Delete` on reminders). All `Design training` controls (card pill badge, empty-state button, swipe tray `Design` button, swipe hint pill, and interactive preview notice banner) share the Warm Sand (`#F3EAD7`) cream theme. Training cards on Mobile surface the clickable `Design training` pill button (`z-index: 2` over `.card-cover-link`) to open the native `Design a Training` flow directly. Because training creation is unavailable on Web, neither the `Design training` button/link nor the swipe tray is rendered on Web. | In Mobile empty day state, show `+ Add event` and `Design training`; in Web empty day state, show only `+ Add event`. |
| **Participant Profile Links** | Every registered participant avatar and player name displayed on a group session or club card links independently to that player's profile (`avatar-link` / `user-link`, subtle scale on hover with soft dark elevation shadow and no green hover stroke). Unlinked guest suffixes (e.g. `(+1 guest)`) remain plain text. | — |
| **Add Event Dialog (`Calendar-3`)** | Triggered by top-right `+` or empty-state `+ Add event`. Fixed dark glass `<dialog>` with Type pills (`Training note`, `Club`, `Match`, `Reminder`), Title, Date (defaults to selected calendar date), Start time, Duration pills (`30 / 60 / 90 / 120 min`) with live end-time calculation, Location, Court, Invite players (`Solo` / `Group`), Notes, and primary `Add to calendar` CTA. | Pre-populates date from selected cell. |

## Icon mapping

- **Lucide (`previews/icons/lucide/`):** `home`, `calendar`, `user`, `shield`, `plus`, `chevron-left`, `chevron-right`, `clock`, `map-pin`, `bell`, `notebook-pen`, `building-2`, `trophy`, `calendar-check`, `layers`, `trash-2`, `x`
- **Custom monochrome stroke SVG (`previews/icons/custom/`):** `shuttlecock.svg` (separate from unmodified upstream Lucide icons, matching `1.8` stroke weight for Smashi Training tiles and filter tab).

## Consumer boundaries & remaining QA

- **badminton-web / badminton-mobile:** Keep existing calendar queries, timezone handling, reminder storage kinds (`training-note`, `club`, `match`, `reminder`), and role checks application-owned. Never rename stored event kinds during visual migration.
- **Consumer QA notes:** Verify WCAG contrast, `44 × 44` touch targets on narrow (`<= 355px`) viewports, keyboard navigation across calendar grid cells, and reduced-motion dialog transitions in production builds.
