# Deals

## Overview

**Deals** represent logistics transactions (e.g. truck, vessel, buyer/seller companies). You can **list**, **create**, and **open** a deal detail page. URLs use the deal **UUID**: `/deals/{uuid}`.

## Access

- Sidebar → **Deals** → `/deals`
- Create → `/deals/create` (route name `deals.create`)

## Create a deal

1. Open **`/deals/create`**.
2. Fill in:
   - **Truck number** (required).
   - **Vessel** — Type to search; pick a vessel from suggestions (search uses `/api/vessels/search`).
   - **Seller company** — Search companies (`/api/companies/search`); selection stores **seller company UUID**.
   - **Buyer company** — If your user type is **trader**, optional buyer company (also by **UUID**).
   - **Remarks** — Optional notes.
3. Submit (`POST` to `deals.store`). On success you are redirected to the **deal detail** page (`deals.show`).

> **End users** may have buyer fields auto-filled by the server — behavior depends on `CreateDealAction` and your role.

## Deal list (`/deals`)

- Shows deals visible to your **company** (per deal-chain / repository rules).
- Open a deal by clicking a row/card — navigates to `/deals/{deal-uuid}`.

## Deal detail (`/deals/{deal}`)

Typical sections (see `Deals/Show.tsx` and related components):

- **Summary** — Truck, vessel, parties, status.
- **Deal chain** — Visualization or API `GET /deals/{deal}/chain` for JSON consumers.
- **Confirmation status** — Update via `PUT /deals/{deal}/confirmation-status` when the UI exposes it.
- **Documents** — Upload gate pass, sale bill, purchase bill (`documents.*` routes) per deal.
- **Payment status** — Link to payment workflow (`payments.update-status` on deal).

Upload flows accept files according to `DocumentController` and related actions.

## Permissions

- You only see deals your **company** is allowed to see (`DealChainRepository` / visibility rules).
- If you get **403** on a deal URL, the deal exists but your company is not in the visible chain.

## Tips

- Keep **vessel name** consistent with stock/vessel records where your process ties them together.
- Company pickers use **UUIDs** server-side; you never need raw numeric company IDs in the UI.

## Related

- **Payments** tied to deals: [Payments](06-payments.md)
- **Stock** may reference vessels: [Stock](05-stock.md)
