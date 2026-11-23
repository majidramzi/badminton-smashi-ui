> **SUPERSEDED / LEGACY v4 HANDOFF NOTICE**
>
> This file records the **initial v4 starter handoff** and does **not** reflect the current approved Smashi UI design system or all 13+ interactive screens.
>
> **Web and Mobile engineers: follow the current authoritative documentation instead:**
> - **Overview & Screen Map:** [`README.md`](../README.md)
> - **Design Tokens (colors, typography, spacing, effects):** [`design-system/tokens/`](../design-system/tokens/)
> - **Web Implementation Guide:** [`design-system/web/implementation.md`](../design-system/web/implementation.md)
> - **Mobile Implementation Guide:** [`design-system/mobile/implementation.md`](../design-system/mobile/implementation.md)
> - **Per-Screen Specifications:** [`design-system/screens/*/specification.md`](../design-system/screens/)
> - **Interactive HTML/CSS/JS Reference Previews:** [`previews/*.html`](../previews/) (open via [`index.html`](../index.html))
> - **Shared SVG Icon Library (94 Lucide + 23 Custom):** [`previews/icons/`](../previews/icons/)
> - **Clean Web & Mobile App Icon Pack:** [`assets/app-icon/README.md`](../assets/app-icon/README.md) &middot; [`previews/brand-icons.html`](../previews/brand-icons.html)

# Smashi handoff v4 — delivery status

## Included
- Approved Smashi raster source logo and standalone S source; transparent PNG derivatives.
- SVG wrappers from v3 (embedded raster): these are valid SVG containers but **NOT editable path-vector logo masters**.
- iOS 1024x1024 app icon and Android adaptive foreground/background/XML examples.
- Splash static PNG, background SVG, diagonal line SVG and animation specification.
- React/TypeScript Login and Training Wizard starter components.
- Dashboard and existing independent normal/hover SVG+PNG icons from v3.
- Brand tokens using only Navy #0C2747, Deep Teal #066B6E, Teal #14B8A6,
  Mint #8FE9D1, Off White #F7FAF9 and Warm Sand #F3EAD7.

## Remaining dependencies (do not misrepresent as complete)
1. **True vector logo:** The approved user-provided logo is raster. Request the original
   designer's SVG/AI/EPS master for an exact editable vector; tracing is not equivalent.
2. **Montserrat integration:** Font binaries are checked in; consumers still need to register the approved faces. See [font documentation](FONTS.md).
3. **Production integration:** Auth, API, routing, session data, accessibility and
   native app configuration must be wired to the real Smashi codebase.
4. **Visual QA:** User-approved dashboard is a reference; validate against screenshots.

## Brand restrictions
No new navigation items: Home, Calendar, Profile only.
No badminton mascot on the dashboard.
Do not change the approved Smashi S mark.
Do not add AI stars, random sports symbols or unrequested new features.
Avoid excessive neon/glass bloom. Use glass selectively with readable contrast.
