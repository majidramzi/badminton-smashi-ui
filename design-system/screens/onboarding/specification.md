# Profile Onboarding (8 Steps + Completion) Specification

Status: owner-approved interactive preview ([preview](../../../previews/onboarding.html), shared shell [`previews/app-shell.css`](../../../previews/app-shell.css)). Added after Create Account (`previews/signup.html`) and aligned option-for-option with [`Edit Profile`](../edit-profile/specification.md).

> This specification defines visual presentation, step sequence, and icon choices only. Auth state, onboarding completion flags, and the interactive SVG Front/Back anatomy component remain owned by `badminton-web` and `badminton-mobile`.

## Flow & Interaction Rules

1. **Entry & Exit Wiring:**
   - **From `Create account` (`signup.html`):** Completing registration (or Google/Apple sign-up) advances directly to `onboarding.html` (carrying the entered first name for personalization).
   - **No Skip Button:** All 8 steps are required; `Next` (Steps 1–7) and `Continue` (Step 8) stay disabled until a valid selection exists. `Back` appears from Step 2 onward.
   - **Completion Screen (`Perfect — Your profile is ready`):** Displays `Nice work, <name>. Let's build your first training together.` with primary `Start training` (`design-training.html`) and secondary `Go to home` (`home.html`).
2. **Fixed Smashi Dark Palette:**
   - Uses `#0C2747` Navy backdrop with layered emerald ribbons, Deep Teal/Mint selected cards (`#066B6E` / `#14B8A6` / `#8FE9D1`), and semantic injury highlight accents (`#FB923C` / `#FDBA74`) for Step 8 Body Map zones.

## 8-Step Sequence & Harmonized Icon Mapping

Every option and icon matches [`Edit Profile`](../edit-profile/specification.md), [`Design a Training`](../design-training/specification.md), and `previews/icons/{lucide,custom}/`:

| Step | Title & Subtitle | Options & Harmonized Icons |
| --- | --- | --- |
| **1 of 8** | **Gender** — *"This helps us personalize your training. Choose what fits you best."* | `Woman` (`venus`), `Man` (`mars`), `Non-binary` (`non-binary`), `Prefer not to say` (`eye-off`). Updates the Step 8 anatomy header (`Female · Anterior`, `Male · Anterior`, `Player · Anterior`). |
| **2 of 8** | **How old are you?** — *"This helps us match better drills for you."* | `Under 13` (`leaf`), `13–17` (`sparkles`), `18–29` (`zap`), `30–39` (`target`), `40–49` (`award`), `50+` (`trophy`). |
| **3 of 8** | **What is your playing level?** — *"This helps us match better drills for you."* | `Beginner` — *Still learning the basics* (`leaf`), `Recreational` — *Play for fun and fitness* (`sun`), `Intermediate` — *Solid rallies and basics* (`gauge`), `Advanced` — *Strong technique and tactics* (`zap`), `Competitive` — *Train to win matches* (`trophy`). |
| **4 of 8** | **What are your main goals?** — *"Pick at least one. You can select all that apply."* (Multi-select checkboxes) | `Better technique` (`custom/focus-technique`), `Improve footwork` (`footprints`), `Increase fitness` (`heart-pulse`), `Match strategy` (`custom/focus-tactics`), `Consistency` (`repeat`), `Mental game` (`brain`), `Power and speed` (`zap`), `Have more fun` (`sparkles`). |
| **5 of 8** | **How do you usually play?** — *"This helps us match better drills for you."* | `Singles` (`user`), `Doubles` (`custom/players-2`), `Mixed doubles` (`users-round`), `A bit of everything` (`layers`). |
| **6 of 8** | **How often do you train?** — *"This helps us match better drills for you."* | `Less than once a week` (`calendar`), `Once a week` (`calendar-days`), `2 times a week` (`calendar-check`), `3 times a week` (`layers`), `4+ times a week` (`flame`). |
| **7 of 8** | **Dominant hand** — *"This helps us match better drills for you."* | `Right-handed` (`custom/hand-right`), `Left-handed` (`custom/hand-left`). |
| **8 of 8** | **Any physical conditions?** — *"Select None, or any areas we should be careful with."* | `No injuries (Healthy)` (`shield-check`), Front/Back toggle with counts, `R · RIGHT` / `L · LEFT` body map slot (`body-anatomy-front.png` + clickable `#FB923C` hotspots), selected zone detail card (`Anatomy`, `Training adjustment`, `Selected · Remove`), removable selected chips, and `Other condition` checkbox + description input. |
