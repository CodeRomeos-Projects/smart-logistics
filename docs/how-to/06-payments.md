# Payments

## Overview

The **Payments** page lists **deal payments** for your organization: amounts, status (pending, cleared, credit, partial), due dates, buyer/seller company names, and a **ledger** of transactions.

## Access

- Sidebar → **Payments** → `/payments` (`payments.index`)

## List and filters

1. Open **`/payments`**.
2. Use the **status** dropdown to filter (e.g. pending, cleared). The page reloads with `?status=...` while preserving scroll where configured.

Each row/card shows:

- Amount, status badges, **overdue** if applicable.
- **Buyer** / **seller** company names (identified by **UUID** in API payloads).
- Link to **Deal** — goes to `/deals/{deal-uuid}` using `deal_uuid` from the payment resource.
- **Ledger** — timeline of recorded payment transactions.

## Record a ledger transaction

1. Click **Ledger** (or equivalent) on a payment.
2. In the dialog, enter transaction details as required (amount, date, method — per `RecordTransactionDialog` and `PaymentController@storeTransaction`).
3. Submit → `POST /payments/{payment-uuid}/transactions` (route `payments.transactions.store`).

The payment is identified by **UUID**, not numeric id.

## Payment status on deals

From the **deal** screen, payment status may be updated via `PUT /deals/{deal}/payment-status` when that UI is present (`payments.update-status`).

## Tips

- Filter by status to focus on **pending** or **overdue** items.
- Use the **Deal** link for full context (documents, chain, confirmation).

## Related

- [Deals](04-deals.md)
