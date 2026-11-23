# Logo provenance and fidelity

> For current logo selection and slogan rules, use the [Smashi logo contract](BRAND_LOGO.md). It supersedes older logo examples below.
- Source files were already present in this project: `SmashiS.png` and `Smashi_Logo_High_Resolution.png`.
- `assets/brand/*-raster.png` are transparent-background derivatives cropped from those images, with original contours and shading preserved. They are high-resolution raster exports, NOT true vector masters.
- `*-raster-embedded.svg` are SVG wrappers containing PNG image data. They are NOT editable vector paths and should not be represented as true vector logos.
- Horizontal lockup is a layout assembled from approved source imagery; compare with brand master before release.
- For a production vector logo, request original designer's path-based SVG/AI/Figma source or authorize manual vectorization and approve the result.
- App, web, and platform icons under `assets/app-icon/` were cleanly regenerated directly from `assets/brand/owner-reference/Smashi-logo.png` (removing legacy ground shadow and dot artifacts). See [`assets/app-icon/README.md`](../assets/app-icon/README.md) and inspect them in [`previews/brand-icons.html`](../previews/brand-icons.html). Check platform mask and scaling on device before release.
