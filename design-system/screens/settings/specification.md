# Settings Screen Specification

Status: revised to match the app's Settings screen; **latest revision pending owner review** ([preview](../../../previews/settings.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css), screen styles [`previews/settings.css`](../../../previews/settings.css)). Linked from the Profile header settings gear.

> This specification defines presentation and structure only. Push notification tokens, privacy persistence, subscription billing state, and sign-out session clearing remain owned by `badminton-web` and `badminton-mobile`.

## Structure (one layout for every surface)

The screen is a single grouped list, in this order, on mobile, narrow phones, and web:

1. **Topbar (mobile):** `<` back to Profile, centered `Settings` title, empty balancing slot on the right.
2. **Header (web):** shared top navigation (`Smashi`, `Home`, `Calendar`, active `Profile`, conditional `Admin`) and a `Settings` page header with `Back to profile`.
3. **Sections**, each an uppercase label above one rounded card of rows:
   - `APPEARANCE` — left column
   - `NOTIFICATIONS` — left column
   - `PRIVACY` — left column
   - `SUBSCRIPTION` — right column
   - `SUPPORT, LEGAL & ACCOUNT` — right column
4. **Sign out:** full-width bordered button with a `log-out` icon, placed last in the right column (on mobile, after all sections). It opens the confirmation modal, and confirming navigates to Login.
5. **Footer:** centered account email · app version · handle, spanning the full width below both columns.

### Responsive behavior

- **Mobile (`390px`) and narrow (`320px`):** one column in this order: Appearance, Notifications, Privacy, Subscription, Support/Legal & Account, Sign out. Sections stack with `22px` gaps. Rows keep a `56px` minimum height; narrow screens reduce horizontal padding to `14px`.
- **Web (`>= 840px` / `1280px`):** two equal columns with `24px` gap.
  - **Left:** Appearance, Notifications, Privacy.
  - **Right:** Subscription, Support, Legal & Account, then Sign out.
  - The footer spans both columns below.
  No section is restyled between surfaces; only the column placement changes.

## Row types

Every setting uses one of these row types. Do not invent new row styles on a new screen; add a row of an existing type or a new section built from the same card and label pattern.

| Type | Anatomy | Used for |
| --- | --- | --- |
| **nav** | `40px` icon badge · bold title · optional muted sub-line · trailing chevron (or a `Fixed` pill) | Opens another screen or detail (`Notification preferences`, `Who can see what`, `Reports & blocks`, `Support`, `Privacy notice`, `Terms of service`, `Delete your Smashi account`, `Smashi Dark (Fixed)`) |
| **toggle** | Bold title · muted sub-line · trailing switch (no icon badge) | Immediate on/off preferences (`In-app notifications`, `Friends`, `Training`, `Profile visible to friends`, `Find me by email (match-only)`, `Allow friend requests`) |
| **link** | Mint icon · mint bold label · mint chevron | Shortcut to another screen (`Open inbox`) |
| **status** | Sand icon badge · bold title · muted sub-line | Read-only summary (`Smashi Pro · Active`) |

Rows are separated by a hairline (`--border-subtle`); the last row in a card has no divider.

## Sections & content

| Section | Rows (in order) |
| --- | --- |
| **Appearance** | nav `Smashi Dark (Fixed)` — sub `Six brand colours · no light mode` — trailing `Fixed` pill. Read-only; the theme is never user-selectable. |
| **Notifications** | nav `Notification preferences`; toggles `In-app notifications` (`All Smashi alerts inside the app.`), `Friends` (`Friend requests and acceptances.`), `Training` (`Invitations, reminders, completions and group invites.`); link `Open inbox` → [`Notifications & Invitations`](../../../previews/notifications.html). |
| **Privacy** | nav `Who can see what`; toggles `Profile visible to friends` (`Who can see your sessions, streak and last training.`), `Find me by email (match-only)` (`Email is used for matching only and is never shown.`), `Allow friend requests` (`People can send you new friend requests.`); nav `Reports & blocks` (sub `No blocked players`) → [`Reports & blocks`](../../../previews/reports-blocks.html). |
| **Subscription** | status `Smashi Pro · Active` — sub `Managed through your app store subscription.` |
| **Support, Legal & Account** | nav `Support` → [`Support`](../../../previews/support.html); nav `Privacy notice` → [`Privacy`](../../../previews/privacy.html); nav `Terms of service` → [`Terms`](../../../previews/terms.html); nav `Delete your Smashi account` → [`Delete account`](../../../previews/delete-account.html). |

Deep links from other screens (`settings.html?section=privacy` or `#privacy`) scroll to that section.

## Adding future settings

1. Add the row to the matching section, or add a new section with the same label and card pattern. Place it by how often people use it: notifications and privacy toggles first, account and legal last.
2. Use the four row types above. Toggles apply immediately with no save step; anything that leaves the app uses a nav row.
3. Each section is assigned to a web column (`left` or `right`) in the data list. Keep the mobile order the same as the list order.
4. Keep Sign out at the end of the right column and the footer last.
5. Use copy in sentence case and keep sub-lines to one or two short lines.

## Icon mapping

- **Lucide (`previews/icons/lucide/`):** `palette`, `bell`, `shield`, `user-x`, `gem`, `inbox`, `arrow-right`, `lock`, `chevron-right`, `chevron-left`, `arrow-left`, `message-square`, `shield-check`, `list-checks`, `trash-2`, `log-out`, `home`, `calendar`, `user`, `x`
