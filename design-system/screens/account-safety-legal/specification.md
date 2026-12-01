# Account Safety, Support, Privacy, Terms & Deletion Specification

Status: owner-requested interactive previews implementing production functional routes in Fixed Smashi Dark styling (`#0C2747` canvas, `#066B6E` / `#14B8A6` / `#8FE9D1` glass & mint accents, semantic danger/notice banners, `Montserrat`, and shared `previews/app-shell.css`).

> These specifications cover presentation, visual hierarchy, modal confirmations, and route connectivity. Account deletion verification APIs, private receipt cryptography, 25-hour hold enforcement, moderation queues, and block persistence remain owned by `badminton-web` and `badminton-mobile`.

## Covered Routes & Interactive Previews

| Route | Preview | Purpose & Key Components |
| --- | --- | --- |
| **`/delete-account`** | [`previews/delete-account.html`](../../../previews/delete-account.html) | Standalone & linked account deletion page: permanent-deletion warning banner, live `Status` & copyable `Reference ID`, `Private recovery receipt` JSON card with one-click copy, collapsible `Restore a saved receipt` drawer, `Account email` verification + code / sign-in link preparation, final Smashi confirmation dialog (`25-hour safety hold`), 4-card `What is removed and retained` grid, `support@smashi.fi` / `privacy@smashi.fi`, and 4-link footer. |
| **`/privacy`** | [`previews/privacy.html`](../../../previews/privacy.html) | App & account privacy notice with `Pre-release notice` banner, revision stamp (`13 November 2026`), sticky desktop `Contents` TOC, sectioned dark glass cards (`What Smashi collects`, `Body Map notes`, `Friends & discovery`, `Reports & blocking`, `Retention & 25-hour safety hold`, `Contact`), and 4-link footer. |
| **`/terms`** | [`previews/terms.html`](../../../previews/terms.html) | Terms of service with `Pre-release notice`, sticky desktop `Contents` TOC, and all 6 sections (`Using Smashi`, `Training safety`, `Content and conduct`, `Privacy and leaving the service`, `Items requiring approval`, `Contact`) linked directly to `/privacy`, `/delete-account`, `/reports-blocks`, and `/support`. |
| **`/support`** | [`previews/support.html`](../../../previews/support.html) | Support & contact page: copyable `support@smashi.fi` and `privacy@smashi.fi` contact cards, interactive support ticket form (`Topic`, `Your email`, `Reference / Player ID`, `Message` with 12-month ticket retention note), self-service cards to `/delete-account` and `/reports-blocks`, and 4-link footer. |
| **`/profile/reports-blocks`** | [`previews/reports-blocks.html`](../../../previews/reports-blocks.html) | In-app blocked player manager (`app-shell`, mobile `← Settings` topbar, desktop header): policy notice (`Unblocking does not restore a friendship or pending requests`, `Report history and private moderation notes are not shown here`), `Reload blocked players` control, player rows with `Unblock` actions, and clean empty state. |

## Profile, Search & Settings Integrations

- **Friend / Other Player Profile (`previews/profile.html`):**
  - Renders a `Report or block` card below the player header with `Report player`, `Block player`, and `Manage blocked players` (`/profile/reports-blocks`).
  - `Report player` opens a Smashi dark modal (`#report-modal`) with quick reason chips, custom `Reason` field, optional `Details`, and `Submit report`.
  - `Block player` replaces native browser `window.confirm()` with a Smashi dark confirmation dialog (`#block-modal`) detailing friendship/request removal and shared training preservation.
  - Blocked profiles show `You blocked this player` + `Unblock` action, and `Find friends` search results display a `You blocked this player` badge instead of `Add friend`.
- **Settings (`previews/settings.html`):**
  - `Privacy` includes a direct link row to `Reports & blocks` (`reports-blocks.html`).
  - Adds `Support, Legal & Account` linking directly to `support.html`, `privacy.html`, `terms.html`, and `delete-account.html`.

## Icon Mapping (`previews/icons/lucide/`)

`trash-2`, `shield-check`, `shield`, `flag`, `user-x`, `user-check`, `list-checks`, `message-square`, `mail`, `send`, `copy`, `check`, `circle-alert`, `circle-check`, `clock`, `refresh-cw`, `chevron-down`, `chevron-up`, `chevron-left`, `chevron-right`, `arrow-left`, `search`, `x`.
