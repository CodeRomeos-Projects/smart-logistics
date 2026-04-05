# Growso — How-to guides

Step-by-step documentation for each major product area. URLs use **UUIDs** in the path (not numeric database IDs).

## Before you start

- Most app pages require **login** and **verified email** (`auth` + `verified` middleware).
- Your **account settings** live under `/settings` (Profile, Password, Appearance).
- The **social profile** (headline, bio, cover, public feed) is separate: use **My Profile** in the user menu or `/profile`.

## Guide index

| Guide | What it covers |
|--------|----------------|
| [Getting started](01-getting-started.md) | First login, navigation, environment notes |
| [Authentication & registration](02-authentication-registration.md) | Email registration, login, password reset, OTP flows |
| [Dashboard & network feed](03-dashboard-network-feed.md) | Feed posts, create post, likes, comments, shares |
| [Deals](04-deals.md) | Create deal, chain, documents, confirmation status |
| [Stock](05-stock.md) | Stock by vessel, adjust quantities, lifting records |
| [Payments](06-payments.md) | Payment list, filters, ledger, recording transactions |
| [Analytics](07-analytics.md) | Dashboard analytics page |
| [Chat](08-chat.md) | Widget, full chat, new chat, search, pins |
| [Profile & following](09-profile-following.md) | Own profile vs others, follow, edit social profile |
| [Team management](10-team-management.md) | Members, approvals, roles, ownership transfer |
| [Account settings](11-account-settings.md) | Settings profile/password/appearance vs social profile |
| [UUIDs & data backfill (operators / developers)](12-uuids-and-backfill.md) | Public identifiers, `php artisan uuid:backfill` |

## Quick routes (authenticated)

| Area | Typical path |
|------|----------------|
| Feed | `/dashboard` |
| Deals | `/deals`, `/deals/create`, `/deals/{deal-uuid}` |
| Stock | `/stock`, `/stock/vessels/{vessel-uuid}` |
| Payments | `/payments` |
| Analytics | `/dashboard/analytics` |
| Chat (list) | `/chat` |
| Chat (room) | `/chat/{chat-uuid}` |
| My social profile | `/profile` |
| Someone’s profile | `/profile/{user-uuid}` |
| Team | `/team` |
| Settings | `/settings/profile`, `/settings/password`, `/settings/appearance` |

## Demo data (local)

If you use the demo seeder (`DemoEnvironmentSeeder`), see that seeder file for **demo emails** and the shared password documented there (typically `password` in local dev).
