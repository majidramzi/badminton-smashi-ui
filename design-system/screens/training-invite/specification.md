# Training Invite Screen Specification

Status: owner-approved interactive preview ([preview](../../../previews/training-invite.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css)). Built from the legacy training invite screen ([`View Training-3.jpg`](../../../assets/reference/Pages/View%20Training-3.jpg)), connected invitation inbox flow, and owner design decisions recorded on 2026-11-23.

> This specification defines presentation and structure only. Group invite persistence, RSVP updates, host reminders, invite cancellation, and skill-level matching remain owned by `badminton-web` and `badminton-mobile`.

## Shared design system & layout rules

1. **Fixed Smashi dark palette:** Uses only the six approved brand colors (`#0C2747` Navy, `#066B6E` Deep Teal, `#14B8A6` Teal, `#8FE9D1` Mint, `#F7FAF9` Off White, `#F3EAD7` Warm Sand) and derived translucencies/blends.
2. **Smashi initial avatars (no cartoon robot avatar):** Replaces the legacy cartoon robot player icon with consistent Smashi initial avatars (`AR`, `AL`, `SM`) with crisp acceptance status dots (`Mint` for Accepted, `Warm Sand` for Pending, muted Off White for Declined) and glass skill chips (`advanced`, `beginner`, `intermediate`).
3. **Interactive participant links & non-link guests:** Registered player avatars and names link directly to player profiles using the shared z-lift / scale hover (no green/mint ring stroke), while `1 Guest` (`Included on court`) renders with a neutral group icon and plain non-clickable text.
4. **Mobile vs Web Desktop layout:**
   - **Mobile (`390px` / `320px`):** Single-column layout with a clean top bar (`<` Back with right-to-left hover sheen `smashi-sheen-rtl`, centered `Training invite`, and bell shortcut to `Notifications & Invitations`).
   - **Web Desktop (`>= 840px` / `1280px`):** Shared top navigation bar (`Smashi`, `Home`, `Calendar`, `Profile`, plus conditional `Admin` pill for Admin role), `← Back` / `All invitations` header, and a **2-column interactive layout** (`minmax(0, 1.08fr)` left for summary, `MESSAGE`, skill-matching note, and action buttons; `minmax(0, 0.92fr)` sticky right sidebar for the `Players` list).

## Interactive states & transitions

| Mode / State | Summary & Player Rows | Actions |
| --- | --- | --- |
| **Recipient · Pending** | Status pill `Waiting for acceptances`, `Group of 3 · 1 / 2 accepted · +1 guest`, host `Message` card, skill-matching note (`weakest skill in the group once ready`). | `Accept` (`btn-pill-mint`) and `Decline` (`btn-pill-ghost`). |
| **Recipient · Accepted (Ready)** | Updates `Your` row & avatar dot to `Accepted`, increments counter (`2 / 2 accepted`), switches header pill to `Ready · All accepted`, and locks matching note to group minimum skill. | `Open View Training` (`./view-training.html?source=generated&from=invite`) and `Reset to pending`. |
| **Recipient · Declined** | Updates `Your` status to `Declined` and explains undo availability. | `Undo / Reconsider` and `Back to Invitations`. |
| **Host view · Sent invite** | Entered from `Invitations -> Sent` or harness preset; shows host ownership plus friend acceptance states (`Accepted` / `Pending`) and host player replacement/removal controls. | `Remind pending` (or `Open View Training` if all accepted) and `Cancel invite`. |

## Host player replacement & removal (Mobile swipe vs Web buttons)

When managing non-host players in **Host view**:

1. **Mobile (`390px` / `320px`):** Swiping a player row right-to-left (`cal-swipe` style gesture tray, plus quick `← Swipe player row for options` helper button) reveals three actions:
   - **`Replace as guest`** (`user-round-plus`): Converts the player slot into `+1 guest` (`Included on court`) and updates group totals live.
   - **`Replace with friend`** (`arrow-left-right`): Opens the Smashi friend selector modal to search and assign an available friend (resetting that slot to `Pending`).
   - **`Remove`** (`user-minus`): Removes the player from the invitation and recalculates acceptance counts and weakest-skill matching.
2. **Web (`Web player` / `Web admin` / `Desktop 1280px`):** Swipe trays are disabled; instead, each manageable player row renders explicit inline pill buttons (`Replace as guest`, `Replace with friend`, `Remove`). Guest rows also support `-1` removal in Host view.

## Icon mapping

- **Lucide (`previews/icons/lucide/`):** `home`, `calendar`, `user`, `users`, `shield`, `bell`, `inbox`, `send`, `chevron-left`, `arrow-left`, `sparkles`, `circle-check`, `clock`, `message-square`, `user-check`, `user-x`, `user-round-plus`, `arrow-left-right`, `user-minus`, `search`, `rotate-ccw`, `x`
