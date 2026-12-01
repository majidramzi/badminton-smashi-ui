# Edit Profile & Physical Conditions Screen Specification

Status: owner-approved interactive preview ([preview](../../../previews/edit-profile.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css)). Built from the legacy profile editing, preferences, and physical condition screens ([`Edit Profile-1.jpg`](../../../assets/reference/Pages/Edit%20Profile-1.jpg), [`Edit Profile-3.jpg`](../../../assets/reference/Pages/Edit%20Profile-3.jpg), [`Edit Profile-4.jpg`](../../../assets/reference/Pages/Edit%20Profile-4.jpg)) and owner decisions recorded on 2026-11-23.

> This specification defines presentation and structure only. Profile persistence, avatar uploads, goal taxonomy, and the interactive Front/Back SVG body-map anatomy component (`Physical Conditions`) remain owned by `badminton-web` and `badminton-mobile`.

## Shared design system & layout rules

1. **Fixed Smashi dark palette:** Uses only the six approved brand colors (`#0C2747`, `#066B6E`, `#14B8A6`, `#8FE9D1`, `#F7FAF9`, `#F3EAD7`) and derived translucencies/blends.
2. **Avatar options:** Supports switching between clean Smashi initial avatars (`Mint`, `Teal`, `Warm Sand`) and an optional portrait photo preview (`previews/profile-assets/sample-avatar.png`) via the `Change photo` modal.
3. **Mobile vs Web Desktop layout:**
   - **Mobile (`390px` / `320px`):** `Edit Profile` shows personal fields (`First name`, `ID`, `Gender`, `Age group`, `Dominant hand`) in a unified left-to-right stacked form and `TRAINING & BODY PROFILE` rows (`Playing Preferences`, `Goals`, `Physical Conditions`). Tapping any training/body row opens that full sub-view cleanly with `< Back` returning to `Edit Profile`, while picker sheets constrain neatly (`smashi-dialog--mobile`, `min(92vw, 358px)`) inside mobile frames.
   - **Web Desktop (`>= 840px` / `1280px`):** Interactive **2-column layout** (`minmax(0, 1fr)` left column for avatar, `PERSONAL INFORMATION`, `TRAINING & BODY PROFILE` menu, and `Back to profile` / `Save`; `minmax(0, 1fr)` sticky right column switching smoothly across `Physical Conditions`, `Preferences`, and `Goals`).

## Sub-sections & Anatomy Slot Contract

| Section | Visual & Interactive Rules | Consumer Integration Notes |
| --- | --- | --- |
| **Personal Information & Live ID Check** | Clean left-to-right stacked dark glass rows for `First name`, `ID` (`majid` input without duplicate `@` inside the box — replacing `Nickname` with live availability checking while typing: checking spinner, `@majid is available` Mint confirmation, or red duplicate-ID error directly inside the `ID` block that keeps `Save` disabled until resolved), and unified Smashi sheet pickers for `Gender`, `Age group` (`Under 13`, `13–17`, `18–29`, `30–39`, `40–49`, `50+`), and `Dominant hand` with distinct per-option icons (`venus`, `mars`, `non-binary`, `eye-off`; `leaf`, `sparkles`, `zap`, `target`, `award`, `trophy`; custom `hand-right`, `hand-left`). Changing `Gender` updates the anatomy header label (`Male · Anterior`, `Female · Anterior`, etc.). | No native `<select>` dropdowns; all picker fields open the unified Smashi modal sheet matching `Select training frequency` and constrain cleanly inside mobile viewports. |
| **Playing Preferences** | Unified Smashi sheet pickers matching Onboarding (`Playing level`: `Beginner`, `Recreational`, `Intermediate`, `Advanced`, `Competitive` with descriptions; `Play style`: `Singles`, `Doubles`, `Mixed doubles`, `A bit of everything`; `Training frequency`: `Less than once a week` through `4+ times a week`) highlighting the active option in Mint/Teal. | Matches Onboarding steps 3, 5, and 6 across every list-picker field in Smashi dark styling. |
| **Goals** | Multi-select goal chips (`Better technique`, `Improve footwork`, `Increase fitness`, `Match strategy`, `Consistency`, `Mental game`, `Power and speed`, `Have more fun`) with distinct icons updating the selected count badge live. | Synced with Onboarding Step 4 and back to the `Goals` summary row (`X selected`). |
| **Physical Conditions (Body Map Slot)** | `No injuries (Healthy)` toggle above a dark Navy/Teal anatomy container (`Front` / `Back` view buttons with badge counts, `R · RIGHT` / `L · LEFT` indicators) embedding the extracted anatomy figure [`body-anatomy-front.png`](../../../previews/profile-assets/body-anatomy-front.png), paired with `#FB923C`/`#FDBA74` injury highlight chips and selected area card (`Anatomy`, `Training adjustment`, `Selected · Remove`), `Other condition` toggle, and free-text condition input (`Disk`). | **Slot contract:** `badminton-web` and `badminton-mobile` replace the placeholder anatomy figure inside `.ep-body-figure-wrap` with their real interactive Front/Back SVG anatomy engine. |

## Icon mapping

- **Lucide (`previews/icons/lucide/`):** `home`, `calendar`, `user`, `users`, `users-round`, `mars`, `venus`, `non-binary`, `eye-off`, `leaf`, `sun`, `zap`, `target`, `shield`, `settings`, `chevron-left`, `chevron-right`, `chevron-down`, `arrow-left`, `camera`, `check`, `circle-check`, `circle-alert`, `loader-2`, `sparkles`, `trophy`, `gauge`, `award`, `plus`, `x`, `sliders-horizontal`, `flag`, `heart-pulse`, `shield-check`, `calendar-check`, `calendar-days`, `layers`, `flame`, `footprints`, `repeat`, `brain`
- **Custom (`previews/icons/custom/`):** `hand-right`, `hand-left`, `players-2`, `focus-technique`, `focus-tactics`
