# Settings Screen Specification

Status: owner-approved interactive preview ([preview](../../../previews/settings.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css)). Built from the legacy settings screen ([`Edit Profile-2.jpg`](../../../assets/reference/Pages/Edit%20Profile-2.jpg)), linked directly from the Profile header settings gear, and adapted to Smashi's fixed theme rules.

> This specification defines presentation and structure only. Push notification tokens, privacy persistence, subscription billing state, and sign-out session clearing remain owned by `badminton-web` and `badminton-mobile`.

## Shared design system & layout rules

1. **Fixed Smashi dark palette:** Uses only the six approved brand colors (`#0C2747`, `#066B6E`, `#14B8A6`, `#8FE9D1`, `#F7FAF9`, `#F3EAD7`) and derived translucencies/blends.
2. **Fixed theme enforcement (`Appearance`):** Because Smashi uses one unified dark visual identity independent of OS appearance, the `Appearance` row displays as a read-only informational entry (`Smashi Dark (Fixed)`) rather than a Light/Dark toggle.
3. **Mobile vs Web Desktop layout:**
   - **Mobile (`390px` / `320px`):** Single-column settings list (`Appearance`, `Notifications`, `Privacy`, `Subscription`, `Sign out`, and `Version 2.6.1`). Tapping any setting item drills into its detail controls with `< Back` returning to the list (and `< Back` from the list returning to `Profile`).
   - **Web Desktop (`>= 840px` / `1280px`):** Shared top navigation bar + **2-column split layout** (`minmax(0, 0.85fr)` sticky settings menu on the left, `minmax(0, 1.15fr)` live interactive section panel on the right).

## Settings sections & actions

| Item | Presentation & Controls | Routing / Behavior |
| --- | --- | --- |
| **Appearance** | `palette` badge, `Smashi Dark (Fixed)` label, and lock pill explaining the fixed 6-color Smashi dark system. | Read-only informational panel. |
| **Notifications** | `bell` badge + interactive switches (`Training invitations`, `Session reminders`, `AI coaching insights`, `Friends activity`). | Includes `Open inbox ->` shortcut to [`Notifications & Invitations`](../../../previews/notifications.html). |
| **Privacy** | `shield` badge + interactive switches (`Profile visible to friends`, `Find me by email (match-only)`, `Include court time in shared stats`) + `Reports & blocks` navigation row. | Mirrors the match-only email privacy contract and routes to [`Reports & blocks`](../../../previews/reports-blocks.html). |
| **Subscription** | `gem` badge + `Smashi Pro · Active` summary card and native store management note. | Presentational status view only. |
| **Support, Legal & Account** | `message-square` badge linking to [`Support`](../../../previews/support.html), [`Privacy notice`](../../../previews/privacy.html), [`Terms of service`](../../../previews/terms.html), and [`Delete your Smashi account`](../../../previews/delete-account.html). | Direct access to all account safety, support, legal, and deletion flows. |
| **Sign out** | `log-out` Warm Sand badge and confirmation modal (`Sign out of Smashi?`). | Confirming navigates to [`Login`](../../../previews/login.html). |

## Icon mapping

- **Lucide (`previews/icons/lucide/`):** `home`, `calendar`, `user`, `shield`, `shield-check`, `arrow-left`, `chevron-left`, `chevron-right`, `pencil`, `palette`, `lock`, `bell`, `gem`, `award`, `log-out`, `message-square`, `list-checks`, `trash-2`, `user-x`, `x`
