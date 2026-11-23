# Forgot & Reset Password Screen Specification

Status: owner-approved interactive preview ([preview](../../../previews/forgot-password.html), shared auth styles [`previews/auth-preview.css`](../../../previews/auth-preview.css) and [`previews/preview-harness.css`](../../../previews/preview-harness.css)). Linked directly from `Forgot password?` on [`Login`](../login/specification.md) and designed uniformly for both Mobile (`390px` / `320px`) and Web Desktop (`1280px` / responsive).

> This specification defines presentation and structure only. Email OTP dispatch, 8-digit code verification, resend cooldowns, and password reset persistence remain owned by `badminton-web` and `badminton-mobile`.

## Shared design system & layout rules

1. **Fixed Smashi dark palette:** Uses the shared Auth dark backdrop (`#0C2747` Navy with `#066B6E` / `#14B8A6` decorative bands), `#F7FAF9` primary copy, `#8FE9D1` Mint links and active highlights, and `Teal → Mint` primary pill CTA with Navy text.
2. **Responsive unified layout (Mobile & Web):**
   - Centered column (`max-width: 480px` outer / `440px` inner content width, matching `Login` and `Create Account`) with Smashi logo lockup at top.
   - 8-digit OTP grid (`grid-template-columns: repeat(8, minmax(0, 1fr))`) scales cleanly from `44px` height / `4px` gap on `320px` narrow screens up to `52px` height / `8px` gap on Desktop without horizontal clipping.

## 3-Step Recovery Flow

| Step | Copy & Elements | Interaction Rules |
| --- | --- | --- |
| **1 · Forgot password** | Title: `Forgot password`. Subtitle: `Enter your account email and we will send an 8-digit reset code.` Email input (`Email` label, `mail` icon), primary CTA `Send reset code`, and `Remembered it? Log in` link to `login.html`. | `Send reset code` stays disabled until a valid email address is entered; submitting advances to Step 2 and carries the entered email forward. |
| **2 · Enter reset code** | Title: `Enter reset code`. Subtitle: `We sent an 8-digit code to <email>. Enter it here — do not use the email link.` Label: `Reset code` over 8 individual numeric boxes, primary CTA `Continue`, `Resend code` Mint link, and `Use a different email` muted link. | Typing auto-advances across the 8 boxes; `Backspace` steps backward; `ArrowLeft`/`ArrowRight` navigate; pasting an 8-digit code fills all boxes in one step. `Continue` enables once all 8 digits are entered. `Use a different email` returns to Step 1. |
| **3 · Set a new password** | Title: `Set a new password`. Subtitle: `Create a strong new password for <email>.` `New password` and `Confirm new password` inputs with Show/Hide eye toggles, password strength meter, and the same 8-rule checklist used in [`Sign Up`](../signup/specification.md). | `Update password` enables once all password requirements and confirmation match are satisfied; submitting returns to `login.html?reset=done`. |

## Icon mapping

- **Lucide (`previews/login-icons/lucide/`):** `email` (`mail`), `password` (`lock`), `show` (`eye`), `hide` (`eye-off`)
