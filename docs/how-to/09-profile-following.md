# Profile & following

## Two different “profiles”

Growso distinguishes:

1. **Social / public profile** (`ProfileController` network views) — Headline, bio, avatar, cover, **activity** posts. Routes: `/profile` (me) and `/profile/{user-uuid}` (others).
2. **Account settings** — Name, email, password under `/settings/*`. See [Account settings](11-account-settings.md).

## My profile (`/profile`)

1. User menu → **My Profile** or go to **`/profile`** (`profile.me`).
2. **Edit** — Toggle edit mode to update **headline**, **bio**, **avatar**, **cover** (multipart upload to `profile.update`).
3. **Save** — Submits **`POST /profile/update`** with multipart form data (social profile controller in `routes/web.php`).

Your **posts** appear in the **Activity** section (same network posts as on the feed, scoped to you).

## Someone else’s profile (`/profile/{user}`)

1. Open **`/profile/{user-uuid}`** (`profile.show`) from a post avatar, follow list, or direct link.
2. View their headline, bio, company, follower counts, and posts.
3. **Follow / Unfollow** — `POST /users/{user}/follow` (`users.follow`) toggles following; the target is identified by **user UUID** in routes.

> Breadcrumb and links must use **UUID** — never numeric user id in the URL.

## Feed vs profile

- **Dashboard** `/dashboard` — Global feed from your network.
- **Profile** — One user’s posts and profile card.

## Tips

- **Follow** builds a graph for your company’s social features; unfollow removes the connection per backend rules.
- Images use **storage URLs**; broken images often mean missing files or `APP_URL` misconfiguration.

## Related

- [Dashboard & network feed](03-dashboard-network-feed.md)
- [Account settings](11-account-settings.md)
