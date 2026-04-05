# Stock

## Overview

**Stock** tracks quantities **per vessel** for your company: total, sold, remaining, and optional **purchase/sale transactions**. **Lifting** records how much was lifted and by which **buyer company**.

## Access

- Sidebar → **Stock** → `/stock`
- Vessel detail → `/stock/vessels/{vessel-uuid}` (route `stock.vessels.show`)

The page may use tabs: **Stock** vs **Lifting** (query `?tab=lifting`).

## Stock tab

### List

- Cards show **vessel name**, dates, quantities, and a **sold %** progress bar.
- Click a card to open **vessel detail**.

### Adjust stock (on vessel detail)

1. Open **`/stock/vessels/{vessel-uuid}`**.
2. Use **Adjust stock** form:
   - **Total quantity** and **sold quantity** (MT).
   - Optionally add a **transaction** (purchase or sale):
     - Choose **supplier** or **buyer** **company** via company search (stores **party company UUID**).
     - Quantity, rate, date.
3. Submit → `POST /stock/adjust` with `vessel_uuid`, totals, and optional nested `transaction.*` fields matching `AdjustStockRequest`.

## Lifting tab (`?tab=lifting`)

1. On **`/stock`** switch to **Lifting**.
2. **Record lifting** form:
   - If no vessel pre-selected, **search vessel** (UUID + name from `/api/vessels/search`).
   - **Buyer company** (UUID).
   - **Quantity lifted**, **date**, **remarks**.
3. Submit → `POST /stock/lifting/adjust` (`AdjustLiftingRequest`: `vessel_uuid`, `buyer_company_uuid`, etc.).

A **lifting chart** lists recent lifting rows (resource exposes vessel/company **UUIDs**).

## Vessel detail views

- **Purchase** vs **sale** transaction lists may be toggled via tabs; data is filtered server-side by `view` query param.

## Tips

- Vessel routes use **UUID** in the URL, not internal ids.
- If adjustment fails validation, fix field errors and resubmit.

## Related

- **Deals** often reference vessels by name when creating: [Deals](04-deals.md)
