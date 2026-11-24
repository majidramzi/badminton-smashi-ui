# Smashi Public Website — Design Specification

- **Preview entry:** [`previews/website/index.html`](../../../previews/website/index.html)
- **Pages included:**
  - `index.html` — Home / Landing (`/` on production web)
  - `features.html` — Features & Badminton Taxonomy (`/features`)
  - `pricing.html` — Plans, Comparison Table & FAQ (`/pricing`)
  - `about.html` — Brand Story & Philosophy (`/about`)
  - `contact.html` — Support & Contact Form (`/contact`)
  - `legal.html` — Privacy Policy & Terms of Service (`/privacy`, `/terms`)
- **Shared assets:** [`previews/website/site.css`](../../../previews/website/site.css), [`previews/website/site.js`](../../../previews/website/site.js)

## Visual & Brand Rules

- **Fixed Smashi Dark Palette:** Uses the six core brand primitives from `design-system/tokens/colors.json` (`#0C2747` Navy, `#066B6E` Deep Teal, `#14B8A6` Teal, `#8FE9D1` Mint, `#F7FAF9` Off White, `#F3EAD7` Warm Sand) plus semantic glass surfaces (`--surface-card`, `--surface-card-strong`, `--surface-card-soft`) and approved status accents (`#FB923C` / `#FDBA74` Moderate, `#F87171` / `#FCA5A5` Validation).
- **Typography:** Montserrat across headings, body copy, and tabular pricing/metrics. Wordmark `Smashi` uses bold italic with uppercase `PLAY • CONNECT • GROW` slogan tracking.
- **Brand & Hero Media:** Uses clean `assets/brand/owner-reference/Smashi-logo.png` in navbar/footer and frameless 3D shuttlecock (`previews/home-assets/shuttlecock-hero.png`) in the Home Hero showcase.
- **Favicons & OG:** Uses `assets/app-icon/web/{favicon.svg,favicon-32x32.png,apple-touch-icon.png,og-image-1200x630.png}`.

## Layout & Navigation Architecture

1. **Sticky Header & Navbar (`76px` min height, `max-width: 1200px`):**
   - Left: Brand logo + `Smashi` wordmark + `PLAY • CONNECT • GROW`.
   - Center (Desktop `> 960px`): `Home`, `Features`, `Pricing`, `About`, `Contact` (active pill uses Deep Teal fill + Mint border).
   - Right (Desktop): `Log In` (`/login`) + Primary sheen pill `Start Free` (`/signup`).
   - Mobile (`<= 960px`): Hamburger toggle opening accessible drawer with navigation links + `Log In` / `Start Free` buttons and `Escape` dismissal.
2. **Home Landing Structure:**
   - **Hero Split:** Player-focused H1, concise value prop, `Start Free on Web` primary CTA, `Try Interactive App` secondary CTA, iOS/Android download badges (opening App Download modal), key metrics, and floating live session mock card + shuttlecock artwork.
   - **4-Card Capability Strip** -> **Interactive 4-Tab Platform Showcase** (AI Builder, Live Runner, Group Invites, Calendar) -> **Bento Features** -> **3-Step How It Works** -> **Player Use Cases** -> **Pricing Teaser** -> **Final CTA Banner**.
3. **4-Column Shared Footer:**
   - Brand column (logo, tagline, description, mobile app trigger), `Website`, `Web & Mobile App`, and `Legal & Brand` columns plus bottom copyright bar.

## Implementation Notes (`badminton-web`)

- Integrate as public Next.js App Router marketing routes (`(marketing)/page.tsx`, `/features`, `/pricing`, `/about`, `/contact`, `/privacy`, `/terms`) sharing a dedicated Marketing layout (`Header` + `Footer`) separate from the authenticated App shell.
- Never hardcode live subscription checkout or real user sessions inside static templates; bind pricing CTAs and contact form submission to `badminton-web` backend endpoints.
