# Social Media Platform Implementation

This plan outlines the integration of a full-fledged LinkedIn-style social media platform directly into the main Dashboard of the Growso app, as well as the addition of a User Profile page.

## User Review Required

> [!IMPORTANT]
> The current Dashboard contains links to Deals, Stock, Payments, and Analytics. We will be transforming the main Dashboard `(/dashboard)` to be the social feed. The existing dashboard elements (Quick actions, Welcome messages) might be moved to a side panel or we can offer a sidebar to navigate to them. Please confirm you are okay with replacing the primary visual of the Dashboard with the Social Feed.

> [!IMPORTANT]
> We will be adding some new fields to support this feature: `avatar_path`, `cover_path`, `bio`, and `headline` to the user to make their profile look like LinkedIn. We will also add a `shares_count` to the `network_posts` table. Is this acceptable?

## Proposed Changes

### Database & Models

- Implement migration to add `avatar_path`, `cover_path`, `bio`, `headline` to `users` table.
- Implement migration to add `shares_count` to `network_posts` table.
- Update `User` and `NetworkPost` models to allow mass-assignment of the new fields.
- Update `NetworkPostRepository` to handle the new `share` interaction.

#### [NEW] `database/migrations/*_add_social_profile_fields_to_users_table.php`

#### [NEW] `database/migrations/*_add_shares_count_to_network_posts_table.php`

#### [MODIFY] `app/Models/User.php`

#### [MODIFY] `app/Models/NetworkPost.php`

#### [MODIFY] `app/Repositories/NetworkPostRepository.php`

---

### Backend Components

- Move the feed loading logic from `NetworkPostController@index` to `DashboardController@index`.
- Create a new `ProfileController` to handle viewing a user's profile and their posts.
- Add routes for user profiles (`/profile/{id}`) and post sharing.

#### [MODIFY] `app/Http/Controllers/DashboardController.php`

#### [MODIFY] `routes/web.php`

#### [NEW] `app/Http/Controllers/ProfileController.php`

---

### Frontend Feed (Dashboard)

- We will revamp the `Dashboard/Index.tsx` to act like a main "Home" feed.
- It will consist of 3 columns on Desktop (Left Profile Card, Middle Feed, Right Trending/News or Quick Actions).
- It will heavily utilize `shadcn/ui` components to create a dynamic, modern feed, with proper dark/light mode support.
- Improve the `PostCard` to support better image carousels, responsive sharing, and a beautiful interaction bar. Include smooth micro-animations for liking and commenting.

#### [MODIFY] `resources/js/pages/Dashboard/Index.tsx`

#### [MODIFY] `resources/js/components/network/post-card.tsx`

#### [MODIFY] `resources/js/components/network/post-form.tsx`

---

### Frontend User Profile

- A new dedicated React page to show user information (cover photo, avatar, headline, bio).
- The profile page will list all `NetworkPost` items created by that user.
- Will look highly polished, inspired by LinkedIn's profile view.

#### [NEW] `resources/js/pages/Profile/Show.tsx`

## Open Questions

> [!WARNING]
> Do you want users to be able to edit their cover photo, avatar, and headline directly from the profile page as part of this task, or would you prefer we just build the UI to display them for now?
> Also, should we remove the standalone `/network` route entirely since it is moving to the dashboard?

## Verification Plan

### Automated Tests

- Running `php artisan test` if tests exist for the network posts, but primarily visual verification.
- Run `npm run build` to verify frontend builds without type errors.

### Manual Verification

- Log in to the application and verify that the dashboard now serves as a feed.
- Verify making a post with images works perfectly.
- Like, comment, and share posts. Ensure counts update reactively.
- Visit the new profile page and verify it displays the user's specific posts.
