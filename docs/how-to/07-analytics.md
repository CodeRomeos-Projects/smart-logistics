# Analytics

## Overview

The **Analytics** page (`/dashboard/analytics`) shows **company-scoped** metrics: loading trends, **stock overview** by vessel, **deal counts** (today / week / month / total), and **payment summary** (cleared, pending, credit, partial, overdue). Data is computed server-side via `GetAnalyticsAction` and may be **persisted** or computed on the fly — see `reportMeta` on the page.

## Access

- Sidebar → **Analytics** → `/dashboard/analytics` (`dashboard.analytics`)

## Using the page

1. Open **`/dashboard/analytics`**.
2. Review **cards** and charts:
   - **Loading** — Loaded vs cancelled over time (per your backend snapshot logic).
   - **Stock overview** — Per-vessel quantities.
   - **Deal stats** — Counts for time windows.
   - **Payments** — Status buckets and overdue count.
3. **Filters** — If the UI exposes **date range** or **days** windows, adjust them and apply. The controller passes `start_date`, `end_date`, and/or `days` query parameters to `GetAnalyticsAction`.

## Report metadata

The page may show **source**, **computed_at**, and whether results are **persisted** (e.g. snapshot tables). Use this to understand if numbers are live or from a scheduled job (`analytics:refresh` in `routes/console.php` if configured).

## Tips

- If numbers look stale, ask an operator whether **`analytics:refresh`** (or your deployment’s equivalent) runs on a schedule.
- Analytics is scoped to **your company** as implemented in `GetAnalyticsAction`.

## Related

- [Stock](05-stock.md), [Payments](06-payments.md), [Deals](04-deals.md)
