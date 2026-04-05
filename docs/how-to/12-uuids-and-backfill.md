# UUIDs, public keys & data backfill

## Audience

This guide is for **developers** and **operators** who deploy or maintain the database. End users do not run these commands.

## Why UUIDs?

- **URLs and APIs** use **UUIDs** (and sometimes **public keys** like `USR-XXXXXXXX` / `CMP-XXXXXXXX`) so **internal numeric IDs** are not exposed in the browser or integrations.
- Laravel route model binding resolves models by **`uuid`** where `HasUuid` sets `getRouteKeyName()` to `uuid`.

## What gets a UUID?

Typical tables (see migration `2026_04_06_120000_add_uuids_and_public_keys.php` and `App\Services\UuidBackfillService`):

- **Users & companies** — `uuid` + **`public_key`** (`USR-` / `CMP-` prefixes).
- **Chats, deals, network_posts, vessels, payments, messages, company_members, company_ownership_transfers** — `uuid` only.

Other entities may still use integer IDs internally in the database; only expose what your **API resources** and **routes** allow.

## First-time migration

When you run:

```bash
php artisan migrate
```

the migration adds nullable columns and then calls **`UuidBackfillService::backfill()`** to fill existing rows.

## Ongoing / repair: Artisan command

If:

- The migration ran before all data existed,
- Rows were inserted **without** UUIDs (raw SQL, imports),
- **Public keys** are missing while UUIDs exist,

run:

```bash
php artisan uuid:backfill
```

### Dry run (counts only)

```bash
php artisan uuid:backfill --dry-run
```

Shows how many rows per table still need `uuid` / `public_key` fixes. **No writes.**

### Safety

- The service only **updates** rows where `uuid` is null/empty or (for users/companies) `public_key` is missing.
- Safe to run **multiple times**.

## Implementation reference

- Service: `app/Services/UuidBackfillService.php`
- Command: `app/Console/Commands/BackfillUuidsCommand.php`
- Migration: `database/migrations/2026_04_06_120000_add_uuids_and_public_keys.php`

## Related application behavior

- **Models** using `HasUuid` auto-assign UUID on **create** when empty.
- **User** / **Company** traits may generate **public_key** on create — backfill covers old rows.

## Related user docs

- [Getting started](01-getting-started.md) — mentions UUID URLs briefly.
