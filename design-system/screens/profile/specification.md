# Profile & Friends Screen Specification

Status: interactive preview — latest metadata revision pending owner review ([preview](../../../previews/profile.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css)). Built from the legacy profile, activity, learning, and friends screens ([`Profile-1.jpg`](../../../assets/reference/Pages/Profile-1.jpg), [`Profile-2.jpg`](../../../assets/reference/Pages/Profile-2.jpg), [`Profile-3.jpg`](../../../assets/reference/Pages/Profile-3.jpg), [`Profile-4.jpg`](../../../assets/reference/Pages/Profile-4.jpg), [`Profile-5.jpg`](../../../assets/reference/Pages/Profile-5.jpg)) and owner decisions recorded on 2026-11-23.

> This specification defines presentation and structure only. Activity history queries, 12-week chart aggregation, streak calculations, Smashi Learning Profile insight synthesis, and friend request persistence remain owned by `badminton-web` and `badminton-mobile`.

## Shared design system & layout rules

1. **Fixed Smashi dark palette:** Uses only the six approved brand colors (`#0C2747` Navy, `#066B6E` Deep Teal, `#14B8A6` Teal, `#8FE9D1` Mint, `#F7FAF9` Off White, `#F3EAD7` Warm Sand) and derived translucencies/blends.
2. **Smashi initial avatars, presence dot & optional portrait photo:** Displays clean Smashi initial avatars (`MJ`, `AL`, `SM`, `MN`, ...) paired with a live presence status indicator (**Active** in green `#22C55E` vs **Idle** in orange `#FB923C`) on both the profile card and friend rows (replacing the legacy cartoon robot friend avatar in `Profile-4.jpg`), while optionally supporting a user photo preview configured in [Edit Profile](../edit-profile/specification.md).
3. **Cross-app player wiring:** Clicking any player avatar, name, or `Profile` navigation link from `Home`, `Calendar`, `Design a Training`, `View Training`, `Training Invite`, or `Notifications` routes directly to `profile.html` (own profile) or `profile.html?user=<id>&from=<screen>` (friend profile with context-aware back navigation).
4. **Mobile vs Web Desktop layout:**
   - **Mobile (`390px` / `320px`):** Top bar (`+` Design Training, `Search` Find friends, `Settings` gear — or `< Back` when inspecting a friend's profile), summary header with `Edit profile` & `Share profile` (or `Invite to train` & `Friends ✓ / Add friend` for a friend), 3-tab switcher (`Progress`, `Activities`, `Learning`), `Streak` card, and the shared 3-item bottom dock (`Home`, `Calendar`, active `Profile`) on own profile.
   - **Web Desktop (`>= 840px` / `1280px`):** Shared top navigation bar (`Smashi`, `Home`, `Calendar`, active `Profile`, plus conditional `Admin` pill) with Search / Bell / Settings header actions, and an interactive **2-column layout** (`minmax(0, 0.88fr)` sticky left column for summary card, `Streak` month dot matrix, and `Friends` card; `minmax(0, 1.12fr)` right column for `Progress`, `Activities`, and `Learning`).

## Tabs, charts & Friends workflows

| Surface / Tab | Visual & Interactive Rules | Actions & Routing |
| --- | --- | --- |
| **Progress** | Player-count filter pills (`All Trainings`, `1 Player`, `2+ Players`) dynamically update `This week` metrics (`Time`, `Sessions`, `Drills`) and the Mint/Teal `Past 12 weeks` SVG area/line chart (`SEP`, `OCT`, `NOV`; `0h 0m`–`28h 0m`, clickable data points). | `See all your activities` switches straight to `Activities`. |
| **Activities** | Live text search + interactive `All Trainings` / `1 Player` / `2+ Players` filters; `<article>` cards use quiet, non-interactive icon-and-text metadata labels for exact player count, optional `Hosted by ...`, and `Self-paced` context—without enclosing borders or backgrounds and never a redundant `GROUP` label—while `.card-cover-link` routes the session title to `View Training`. Filter buttons remain visibly interactive and distinct from static labels. | Tapping any session opens [`View Training`](../../../previews/view-training.html?from=profile). |
| **Learning** | `Smashi Learning Profile` card with glass insight items (`HIGH-COMPLETION DRILL`, `PREFERRED EFFECTIVE INTENSITY`, `RECENT CHALLENGE`) and category filter chips. | Filter between `All`, `High-completion`, `Intensity`, `Challenges`. |
| **Friends & Find friends** | Modal/sheet accessible from `3 friends`, top-bar Search icon, or Desktop `Friends` card; switches between `Your friends` (`YOUR FRIENDS · N`) and `Find friends` (`"Search by nickname or email. Email is match-only and never shown."`, requiring `>= 2` characters before showing `Add friend` / `Sent`, or a `You blocked this player` badge for blocked accounts). | Clicking a friend opens that friend's profile view (`?user=...`). |
| **Player Safety (`Report or block`)** | On non-own profiles, a `Report or block` card renders `Report player` (`#report-modal` with quick reason chips, `Reason`, `Details`), `Block player` (`#block-modal` native Smashi Dark dialog replacing `window.confirm()`), and `Manage blocked players` link. | Links to [`Reports & blocks`](../../../previews/reports-blocks.html) and updates Search/Profile state immediately. |

## Icon mapping

- **Lucide (`previews/icons/lucide/`):** `home`, `calendar`, `user`, `users`, `shield`, `bell`, `settings`, `plus`, `search`, `chevron-left`, `chevron-right`, `arrow-left`, `arrow-right`, `pencil`, `share-2`, `flame`, `chart-no-axes-column`, `activity`, `sparkles`, `user-check`, `user-plus`, `user-x`, `flag`, `x`
