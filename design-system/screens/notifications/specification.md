# Notifications & Invitations Screen Specification

Status: owner-approved interactive preview ([preview](../../../previews/notifications.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css)). Built from the legacy notification and invitation inbox screens ([`Notification-1.jpg`](../../../assets/reference/Pages/Notification-1.jpg) and [`Notification-2.jpg`](../../../assets/reference/Pages/Notification-2.jpg)), connected from the Home bell action and linking directly into Training Invite and View Training.

> This specification defines presentation and structure only. Notification streams, read-state sync, coaching insight generation, and received/sent invitation queries remain owned by `badminton-web` and `badminton-mobile`.

## Shared design system & layout rules

1. **Fixed Smashi dark palette:** Uses only the six approved brand colors (`#0C2747`, `#066B6E`, `#14B8A6`, `#8FE9D1`, `#F7FAF9`, `#F3EAD7`) and derived translucencies/blends.
2. **Connected inbox entry & routing:**
   - **Entry from Home:** Tapping the header Bell icon (`#btn-notifications`) on Home opens `Notifications & Invitations`.
   - **Forward routing:** Tapping invitation cards opens [`Training Invite`](../../../previews/training-invite.html) (`Received` opens Recipient mode; `Sent` opens Host mode). Tapping completed-training or progress notifications routes to [`View Training`](../../../previews/view-training.html) or profile insight placeholders.
3. **Mobile vs Web Desktop layout:**
   - **Mobile (`390px` / `320px`):** Header with `<` Back to Home, dynamic title (`Notifications` / `Invitations`), and `Mark all as read` action; segmented switcher (`Notifications` with unread count badge | `Invitations` with pending invite badge); plus `Received` / `Sent` subtabs inside Invitations.
   - **Web Desktop (`>= 840px` / `1280px`):** Shared top navigation bar (including conditional `Admin` pill), `Notifications & Invitations` header with `Mark all as read`, and a **2-column split view** showing `Notifications` on the left (`minmax(0, 1.15fr)`) and `Invitations` (`Received | Sent`) side-by-side on the right (`minmax(0, 0.85fr)`).

## Card types & states

| Section | Card Rules | Empty / Caught-up State |
| --- | --- | --- |
| **Notifications Feed** | Unread items show a subtle Mint highlight border and Mint unread dot; leading circular Mint/Sand icon (`lightbulb` for Smashi coaching insights / progress, `trophy` for completed trainings) or clickable player avatar (`AL`) linking to that player's profile. Tapping an item clears its unread state. | Displays `"You're all caught up"` card with `bell-off` icon (`Empty / Caught up` state). |
| **Invitations (`Received` & `Sent`)** | Subtabs toggle between `Received` invites (highlighted Mint border on pending `Waiting for acceptances` invites alongside `Training created` and `Match` Warm Sand badges) and `Sent` invites (`1 / 2 accepted`, `All accepted`). | Displays `"No received/sent invitations"` empty state card (`inbox` icon). |

## Icon mapping

- **Lucide (`previews/icons/lucide/`):** `home`, `calendar`, `user`, `shield`, `chevron-left`, `arrow-left`, `bell`, `bell-off`, `check-check`, `inbox`, `send`, `lightbulb`, `trophy`
