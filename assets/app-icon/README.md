# Smashi App, Web & Platform Icon Pack

All assets in this folder were cleanly regenerated from the owner-approved transparent primary mark:
`assets/brand/owner-reference/Smashi-logo.png` (`795 × 822` RGBA PNG, clean transparent edges).

Inspect every export visually (and toggle all 7 background/contrast variants in simulated Browser, iOS, Android, and Social cards) at **`previews/brand-icons.html`**.

## Recommended Default

- **Primary App / Web Icon (`Halo Navy`):** Navy `#0C2747` backdrop with subtle Deep Teal `#066B6E` / Teal `#14B8A6` radial halo and crisp Lanczos-scaled 3D teal S-mark.
- **Browser Tab Favicon:** Use `web/favicon.svg` + `web/favicon.ico` + `web/favicon-32x32.png` (8× supersampled rounded container for legibility at `16px`).

## Directory Structure

| Path | Target | Contents |
| --- | --- | --- |
| `app-icon-{1024,512,192,180}.png` | Shared root icons | Halo Navy primary app icon (`1024` App Store/Expo, `512` Google Play, `192` PWA, `180` Apple touch) |
| `web/` | **Web / Next.js (`public/`)** | `favicon.ico` (`16/32/48`), `favicon-{16x16,32x32,48x48}.png`, `favicon.svg`, `apple-touch-icon.png`, `icon-{192,512}.png`, `icon-maskable-{192,512}.png`, `mstile-150x150.png`, `monochrome-{mark,light}-512.png`, `og-image-1200x630.png`, `site.webmanifest`, `browserconfig.xml` |
| `ios/` | **iOS / Xcode (`Assets.xcassets/AppIcon.appiconset/`)** | `AppIcon-{1024,180,167,152,120,87,80,76,60,58,40}.png` + `Contents.json` |
| `android/` | **Android / Expo native (`res/`)** | `ic_launcher.xml` (with `<monochrome>`), `ic_launcher_{background,foreground,monochrome}.png` (`432×432`), `ic_notification.png` (`96×96`), `mipmap-{mdpi,hdpi,xhdpi,xxhdpi,xxxhdpi}/ic_launcher{,_round}.png` |
| `mobile/` | **Expo Splash** | `splash-icon-1024.png` (`1024×1024` transparent mark on `#0C2747` splash backdrop) |
| `variants/` | **Design comparison (`512×512`)** | `variant-{halo-navy,solid-navy,deep-teal,off-white,transparent-mark,monochrome-dark,monochrome-light}-512.png` |
