---
name: Complete logistics modules
overview: Finish Chat, Deals/deal-chain, Payments/transactions, Lifting, Stock, and Analytics by fixing cross-cutting issues (Inertia paths, enums, API/UX wiring), then delivering each module with repository-backed backends and reusable shadcn-first, mobile-first UIs with dark/light support.
todos:
  - id: phase-0-cross-cutting
    content: Fix Inertia page path casing; payment enum/UI/request alignment; chat POST vs JSON + register reminder/search routes; resolve stock/lifting route vs tab
    status: completed
  - id: module-chat
    content: "Complete chat: broadcast in CreateChatAction, New Chat dialog, mobile-first room, pin/reminder/search UX, optional Reverb later"
    status: completed
  - id: module-deals-chain
    content: "DealChainRepository + GetDealChainAction: return multi-step chain; update DealController + DealChainVisualization (stepper/mobile scroll)"
    status: completed
  - id: module-payments
    content: Payment forms with cleared/credit/partial; RecordPaymentTransactionAction + route; transaction timeline; Payment index filters
    status: completed
  - id: module-lifting-stock
    content: Unify lifting entry points; polish Stock Index/vessel-detail; vessel create if required
    status: completed
  - id: module-analytics
    content: Align analytics payment keys with enums; responsive metrics/charts; empty/loading states
    status: completed
  - id: shared-ui
    content: Extract reusable layout/empty/filter/status components (shadcn, mobile-first, theme-safe)
    status: completed
  - id: todo-1775370122620-9ujwce96f
    content: Create a seeder for demo use and how-to.
    status: completed
  - id: todo-1775370148035-7c2l9re8d
    content: Make the UI/UX attractive
    status: completed
  - id: todo-1775371020417-9zqoyo1v1
    content: Create a good attractive hompage
    status: pending
isProject: false
---

# Complete Smart Logistics modules (step-by-step)

## Current baseline (from [docs/](docs/) and codebase)

- **Architecture**: Repository + Action + thin Controller pattern is already established ([`docs/IMPLEMENTATION_STATUS.md`](docs/IMPLEMENTATION_STATUS.md), examples in [`app/Repositories/`](app/Repositories/), [`app/Actions/`](app/Actions/)).
- **Social**: Feed on [`DashboardController`](app/Http/Controllers/DashboardController.php) + [`resources/js/pages/Dashboard/Index.tsx`](resources/js/pages/Dashboard/Index.tsx); profile in [`ProfileController`](app/Http/Controllers/ProfileController.php) / [`resources/js/pages/Profile/Show.tsx`](resources/js/pages/Profile/Show.tsx).
- **Routes**: [`routes/web.php`](routes/web.php) wires deals, documents, payments, stock (including lifting), chat, analytics.

**Critical gaps to fix before or alongside features**

1. **Inertia page names vs filesystem case** — Controllers render lowercase paths (`chat/index`, `chat/room`, `stock/vessel-detail`, `stock/lifting`) while pages live under `Chat/` and `Stock/`. This works on Windows but often **breaks on Linux CI/production**. Standardize on one convention (recommended: **PascalCase matching folders**, e.g. `Chat/Index`, `Stock/VesselDetail`) and update all `Inertia::render()` calls.
2. **Payments enum mismatch** — DB allows `pending`, `cleared`, `credit`, `partial` ([`create_payments_table` migration](database/migrations/2025_12_09_155319_create_payments_table.php)). [`SetPaymentStatusRequest`](app/Http/Requests/SetPaymentStatusRequest.php) matches that. The UI uses `paid` / `overdue` ([`payment-status-selector.tsx`](resources/js/components/deals/payment-status-selector.tsx), [`Payments/Index.tsx`](resources/js/pages/Payments/Index.tsx)) which **do not match** the backend. Map **cleared** (not “paid”), derive **overdue** from `is_overdue` / dates, and add required fields (`amount`, conditional `due_date`, `remaining_amount`) per the Form Request.
3. **Chat JSON vs Inertia** — [`ChatController::sendMessage`](app/Http/Controllers/ChatController.php) returns **JSON**, while [`message-input.tsx`](resources/js/components/chat/message-input.tsx) uses **Inertia `post`**, which expects an Inertia-compatible response. This likely breaks sends unless changed to **`fetch`/`axios` + CSRF** or the controller returns `redirect()->back()` with flash (less ideal for instant UI). Same consideration for any JSON-only endpoints consumed from the browser.
4. **Missing routes for implemented controller methods** — [`setReminder`](app/Http/Controllers/ChatController.php) and [`search`](app/Http/Controllers/ChatController.php) exist but **are not registered** in [`routes/web.php`](routes/web.php).
5. **Stock lifting page** — [`StockController::lifting`](app/Http/Controllers/StockController.php) renders `stock/lifting`, but **no such page exists** (lifting is already a **tab** on [`Stock/Index.tsx`](resources/js/pages/Stock/Index.tsx)). Either remove the redundant route or add a thin page that redirects to `/stock?tab=lifting`.
6. **Broadcast chats** — [`CreateChatAction`](app/Actions/CreateChatAction.php) handles `personal` and `group` only; **`broadcast` is not implemented** (participants/recipients).

```mermaid
flowchart LR
  subgraph ui [React_Inertia]
    Pages[Pages]
    Shadcn[shadcn_ui]
  end
  subgraph http [Laravel]
    Ctrl[Controllers]
    Act[Actions]
    Repo[Repositories]
  end
  Pages --> Ctrl
  Ctrl --> Act
  Act --> Repo
```

---

## Phase 0 — Foundations (short, blocking)

| Task                                                                      | Why                                     |
| ------------------------------------------------------------------------- | --------------------------------------- |
| Unify Inertia page paths with actual filenames                            | Avoid production build/runtime failures |
| Align payment labels, validation, and `PaymentResource` with schema       | Fix broken updates and lists            |
| Wire chat send/reminder/search consistently (routes + HTTP client choice) | Reliable chat UX                        |
| Resolve `stock/lifting` vs tab duplication                                | No dead routes or 404s                  |

---

## 1. Chat module

**Backend (repository pattern)**

- Register **POST** `chat/messages/{message}/reminder` and **GET** `chat/{chat}/search` (or nested under messages) in [`routes/web.php`](routes/web.php); add Form Requests if missing.
- Complete **broadcast** in [`CreateChatAction`](app/Actions/CreateChatAction.php) + [`ChatRepository`](app/Repositories/ChatRepository.php) (participant rules per product spec in [`docs/LARAVEL_PROJECT_PLAN.md`](docs/LARAVEL_PROJECT_PLAN.md) §3.3).
- Optional later phase: **Laravel Reverb + Echo** private channel per chat, subscribe in [`Chat/room.tsx`](resources/js/pages/Chat/room.tsx), dispatch on existing [`MessageSent`](app/Events/MessageSent.php) (verify listener/broadcast setup). Keeps Phase 1 usable with **polling or manual refresh** if you defer real-time.

**Frontend (shadcn, mobile-first)**

- **New chat** dialog: reuse existing user search ([`api/users/search`](routes/web.php)) + `POST chat` ([`ChatController::store`](app/Http/Controllers/ChatController.php)).
- **Room layout**: full-width on small screens; optional two-column shell on `md+` (list + thread) matching common chat UX.
- **Pinned / reminder** actions on [`message-item`](resources/js/components/chat/message-item.tsx) (wire to new routes).
- **Search** in header calling the search endpoint with results panel.

---

## 2. Deals and deal chain

**Backend**

- Today [`DealController::chain`](app/Http/Controllers/DealController.php) returns a **single** `DealResource`, and [`DealChainVisualization`](resources/js/components/deals/deal-chain-visualization.tsx) treats “chain” as one deal — not a multi-hop chain.
- Extend [`DealChainRepository`](app/Repositories/DealChainRepository.php) with something like `getChainSteps(Deal $deal, Company $company): array` (ordered `DealChain` rows with visibility), and use [`GetDealChainAction`](app/Actions/GetDealChainAction.php) from the controller to return **structured data** (nodes + edges or ordered list). Enforce authorization in the action.

**Frontend**

- Replace the single-card UI with a **stepper / horizontal scroll on mobile** (shadcn `Card`, `Badge`, optional graph primitives) showing parties and positions from the API.
- Keep [`Deals/Show.tsx`](resources/js/pages/Deals/Show.tsx) as the hub for documents + payment + confirmation; ensure fetch uses Ziggy/`route()` and passes CSRF where needed.

---

## 3. Payments and transactions

**Backend**

- [`PaymentRepository::recordTransaction`](app/Repositories/PaymentRepository.php) exists — add an **Action** (e.g. `RecordPaymentTransactionAction`) and a **controller route** (e.g. `POST payments/{payment}/transactions`) for ledger entries, validated by a Form Request.
- Ensure [`PaymentResource`](app/Http/Resources/PaymentResource.php) always `load('transactions')` where the UI needs history.

**Frontend**

- Fix status UX to **cleared / pending / credit / partial**; show **overdue** via badge from `is_overdue`.
- **Deal page**: extend [`payment-status-selector`](resources/js/components/deals/payment-status-selector.tsx) with amount/due date/remaining fields driven by validation rules.
- **Payments index**: add **filters** (status), link to deal, optional **transaction timeline** component (reusable `Timeline` or `Table`).

---

## 4. Lifting (and its relation to Stock)

- Primary UX: **Stock → Lifting tab** on [`Stock/Index.tsx`](resources/js/pages/Stock/Index.tsx) with [`adjust-lifting-form`](resources/js/components/stock/adjust-lifting-form.tsx) and [`lifting-chart`](resources/js/components/stock/lifting-chart.tsx).
- Backend: [`StockController::adjustLifting`](app/Http/Controllers/StockController.php) + [`AdjustLiftingAction`](app/Actions/AdjustLiftingAction.php) + [`LiftingRepository`](app/Repositories/LiftingRepository.php) — verify end-to-end after payment enum and Inertia fixes.
- Remove or implement [`StockController::lifting`](app/Http/Controllers/StockController.php) / route to avoid confusion.

---

## 5. Stock module

- **Summary** [`StockController::index`](app/Http/Controllers/StockController.php) + [`StockRepository::getSummary`](app/Repositories/StockRepository.php): polish [`VesselCard`](resources/js/components/stock/vessel-card.tsx) for touch targets and readable typography on small screens.
- **Vessel detail** [`stock/vessel-detail`](resources/js/pages/Stock/vessel-detail.tsx): align path naming in Phase 0; ensure purchase/sale toggle and transactions match [`StockController::show`](app/Http/Controllers/StockController.php).
- Add vessel creation if the product requires it (may need [`VesselController`](app/Http/Controllers/VesselController.php) + form — confirm against [`docs/LARAVEL_PROJECT_PLAN.md`](docs/LARAVEL_PROJECT_PLAN.md) §3.4).

---

## 6. Analytics

- [`GetAnalyticsAction`](app/Actions/GetAnalyticsAction.php) + [`AnalyticsRepository`](app/Repositories/AnalyticsRepository.php) already power [`Dashboard/Analytics.tsx`](resources/js/pages/Dashboard/Analytics.tsx).
- Align **payment summary** keys with real enums (**cleared** not “paid”).
- UX: responsive grid of metric cards, chart containers that don’t overflow on mobile, filter form already started — tighten loading/empty states.
- Optional: export CSV or print-friendly view (only if needed; keep scope tight).

---

## Refactor and reusability (ongoing)

- Extract repeated patterns into **`resources/js/components/`** (e.g. `PageHeader`, `FilterBar`, `StatusBadge`, `EmptyState`, `DealLink`) using existing shadcn tokens in [`components/ui/`](resources/js/components/ui/).
- **Dark/light**: rely on existing theme provider ([`appearance` settings](resources/js/pages/settings/appearance.tsx)) and semantic Tailwind classes (`bg-background`, `text-muted-foreground`).
- **Backend**: new queries go into the appropriate **Repository**; controllers stay thin; new validation in **Form Requests**.

---

## Suggested execution order

1. Phase 0 (paths, payments, chat HTTP, routes, stock route cleanup)
2. Chat (functional send + new chat + reminders/pins + broadcast)
3. Deals chain API + visualization
4. Payments + transactions
5. Lifting + stock polish
6. Analytics alignment + UX pass
7. (Optional) Real-time chat

This matches your requested modules while keeping each step shippable and testable (`php artisan test`, `npm run build`).
