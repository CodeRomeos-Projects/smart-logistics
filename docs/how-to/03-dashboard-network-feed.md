# Dashboard & network feed

## What it is

The **Dashboard** at `/dashboard` is the main **social / network feed** after login. It shows:

- A **mini profile** (on large screens): avatar, cover, headline.
- **Create a post** — composer at the top of the feed.
- **Post cards** — content, images, likes, comments, shares.
- Optional side column (e.g. industry news placeholders).

Breadcrumbs show **Feed**.

## Create a post

1. Go to **`/dashboard`**.
2. In the post form, enter **text** and optionally **attach images** (per your `PostForm` / controller limits).
3. Submit. The post appears in the feed and is associated with your **user** and **company** as returned by the API.

### Validation and errors

- If submission fails, field errors appear under the form. Fix issues and retry.

## Interact with posts

On each **PostCard**:

- **Like** — Toggles a like (`POST /network/posts/{post}/like`). Route parameter `{post}` is the post’s **UUID**.
- **Comment** — Opens or expands comments; submit adds a comment (`POST /network/posts/{post}/comment`).
- **Share** — Records a share (`POST /network/posts/{post}/share`).

Comments and likes update counts as implemented in the UI.

## Empty feed

If there are no posts, you’ll see a message such as “No posts yet.” Creating the first post populates the feed.

## Network index (if used)

There may be a separate **`/network`** or similar route for a dedicated network page — check `routes/web.php` and `Network/index.tsx`. The primary feed in this project is **`/dashboard`**.

## Related

- **Public profile** and activity: [Profile & following](09-profile-following.md)
- Post URLs use **UUIDs**: [UUIDs & backfill](12-uuids-and-backfill.md)
