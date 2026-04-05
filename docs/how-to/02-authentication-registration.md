# Authentication & registration

## Overview

Growso supports **email/password** registration and login, plus optional **mobile OTP** flows (see your deployed `routes/auth.php` and controllers for exact behavior). The main app area requires **authentication** and **email verification**.

## Register with email (`/register`)

1. Open **`/register`** (guest only).
2. Fill in:
   - **Name**, **phone**, optional **email**, **password** (and confirmation) as required by the form.
   - **User type** (e.g. trader vs end user) if shown.
   - **Company**:
     - **Join existing company** — Search and select a company. The form stores a **company UUID** (not a numeric id).
     - **New company** — Complete company details (address, category, location, verification document if required).
3. Submit. Complete any **email verification** step.

### After registration

- You may be redirected to **login** or **verify email**.
- Until `email_verified_at` is set, **`verified`** middleware can block dashboard routes — check your inbox and use the verification link.

## Login (`/login`)

1. Go to **`/login`**.
2. Enter identifier (email or phone, depending on form) and password.
3. Submit. Successful login redirects to **dashboard** or the intended URL.

### Mobile OTP login (if enabled)

- Flows such as **`login.mobile.send-otp`** / **`login.mobile.verify-otp`** may be available for passwordless login. Use the on-screen steps; exact copy depends on your `login` page implementation.

## Forgot password

1. Open **`/forgot-password`** (`password.request`).
2. Enter your **email**.
3. Use the link in the email to open **`/reset-password/{token}`** and set a new password (`password.reset` / `password.store`).

## Logout

- From the **user menu** → **Log out** (`POST /logout`, route name `logout`).

## Registration: mobile OTP path (`/register/mobile`)

Some deployments expose a **separate mobile registration** wizard:

1. **`/register/mobile`** — Collects registration fields (check `SendOTPRequest` rules: name, phone, company address, category, etc.).
2. **`/register/mobile/send-otp`** — Sends OTP (implementation may be stubbed in development).
3. **`/register/mobile/verify`** — Enter OTP.
4. **`/register/mobile/verify-otp`** — Completes registration and logs you in.

> **Note:** The mobile flow’s validation may differ from the email registration form (e.g. always requiring full company address). Align your UX with `MobileOTPRegistrationController` if you rely on “join existing company” for mobile.

## Security tips

- Use a unique password; enable 2FA only if your deployment adds it.
- Log out on shared devices.
- Do not share **OTP** codes.

## Related

- Account fields: [Account settings](11-account-settings.md)
- Company selection uses **UUIDs**: [UUIDs & backfill](12-uuids-and-backfill.md)
