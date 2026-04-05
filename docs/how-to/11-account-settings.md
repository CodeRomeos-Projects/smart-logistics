# Account settings

## Overview

**Settings** under `/settings` manage **account-level** data: profile fields handled by `Settings\ProfileController`, **password**, and **appearance** (theme). This is separate from the **social profile** at `/profile` (headline, bio, cover, feed).

## Access

- User menu → **Settings** → typically **`/settings/profile`** (`profile.edit` in `routes/settings.php`).

## Profile (`/settings/profile`)

1. Open **`/settings/profile`** (route name `profile.edit` in `routes/settings.php`).
2. Update **name**, **email** (if editable), and other fields shown on the form.
3. Save — **`PATCH /settings/profile`** (named `profile.update` in settings).  
   This is **not** the same endpoint as the **social profile** save on **`POST /profile/update`** (`routes/web.php`), which updates headline, bio, and images.

### Delete account

- If the UI exposes **delete account**, it calls `DELETE /settings/profile` (`profile.destroy`) with confirmation. **Irreversible** — use only when intended.

## Password (`/settings/password`)

1. Go to **`/settings/password`** (`password.edit`).
2. Enter current password and new password (with confirmation).
3. Submit — `PUT /settings/password` (`password.update`).

## Appearance (`/settings/appearance`)

1. Open **`/settings/appearance`** (`appearance`).
2. Choose **light** / **dark** / **system** (per your `appearance` page).
3. Preference is stored (often in cookies via `HandleAppearance` middleware).

## Confirm password

- Sensitive actions may redirect to **`/confirm-password`** (`password.confirm`) before proceeding.

## Comparison: Settings vs social profile

| Topic | Settings (`/settings/...`) | Social profile (`/profile`) |
|--------|----------------------------|-----------------------------|
| Purpose | Account, security, theme | Public-facing headline, bio, images, activity |
| Main routes | `settings/profile`, `settings/password`, `appearance` | `profile.me`, `profile.show`, `profile.update` |

## Related

- [Profile & following](09-profile-following.md)
