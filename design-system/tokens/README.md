# Smashi design tokens

`colors.json` defines the fixed **Smashi Dark** theme for both web and mobile:
- `brand`: the six approved brand primitives (`navy`, `deepTeal`, `teal`, `mint`, `offWhite`, `warmSand`).
- `semantic`: the unified fixed-theme surface, border, text, accent, gradient, and focus roles derived from those primitives (legacy `semantic.light` and `semantic.dark` branches have been removed).
- `statusExceptions`: narrow, spec-approved status, intensity, and validation tones (`Profile` presence, `Design a Training` intensity, `Signup` / `Forgot Password` weak-password indicator, and `Edit Profile` duplicate-ID error).

`typography.json`, `spacing.json`, and `effects.json` contain working scales and frosted-glass/motion effects aligned to the same fixed Smashi Dark palette; apply screen-specific values from a reviewed spec rather than assuming every legacy value is approved.

Do not change approved palette values or invent parallel values in consumers. Record new shared roles here before adopting them on both platforms. `src/styles/tokens.json` is a legacy starter snapshot; generated outputs and schema validation are not available yet.

See the [web guide](../web/implementation.md) and [mobile guide](../mobile/implementation.md). Historical artwork is under [assets/reference](../../assets/reference/); use the [brand contract](../../docs/BRAND_LOGO.md) for logo selection.
