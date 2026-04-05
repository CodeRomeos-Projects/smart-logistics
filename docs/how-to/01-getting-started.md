# Getting started

## What Growso is

Growso is a logistics-oriented web app: **feed**, **deals**, **stock**, **payments**, **analytics**, **chat**, **profiles**, and **team** management. The UI is built with **Laravel**, **Inertia.js**, and **React**.

## Requirements to use the app

1. **Account** — Register or receive an invite from your organization (depending on how your instance is configured).
2. **Verified email** — Most routes require `verified`. After registration, complete **email verification** when prompted.
3. **Browser** — A modern browser with JavaScript enabled.

## Signing in

1. Open the application URL (for example `https://your-domain` or local `http://localhost:8000`).
2. Go to **Login** (`/login`).
3. Sign in with the credentials your administrator gave you, or use **forgot password** if email login is enabled.

## Main navigation (sidebar)

After login you typically see:

- **Dashboard** — Opens the **Feed** (`/dashboard`): network posts and “create post”.
- **Deals** — List and create logistics deals (`/deals`).
- **Stock** — Vessel stock and lifting (`/stock`).
- **Payments** — Payment overview (`/payments`).
- **Analytics** — Metrics page (`/dashboard/analytics`).

Footer links may point to external **Repository** / **Documentation** (starter-kit defaults); replace these in your deployment if needed.

## User menu (bottom of sidebar)

- **My Profile** — Social/profile page at `/profile` (headline, bio, cover, activity).
- **Settings** — Account settings at `/settings/profile` (name, email, etc., depending on implementation).
- **Log out** — Ends the session.

## Features not in the main sidebar

- **Chat** — Floating **Messages** widget (on layouts that include it) and full pages under `/chat`.
- **Team** — Open `/team` directly (member list, pending requests, ownership transfer). Add a sidebar link in your fork if you want it visible everywhere.

## URLs and IDs

Routes use **UUIDs** (e.g. `/deals/550e8400-e29b-41d4-a716-446655440000`) so internal numeric IDs are not exposed. Users and companies also have human-readable **public keys** (e.g. `USR-XXXXXXXX`, `CMP-XXXXXXXX`) where implemented.

## Next steps

- New user: [Authentication & registration](02-authentication-registration.md)
- Daily use: [Dashboard & network feed](03-dashboard-network-feed.md), then [Deals](04-deals.md), [Stock](05-stock.md), [Payments](06-payments.md)
