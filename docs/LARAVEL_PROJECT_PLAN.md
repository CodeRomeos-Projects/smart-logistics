# Growso Business Studio - Laravel Full Stack Project Plan

## Executive Summary

Growso Business Studio is a comprehensive B2B coal trading logistics platform designed to streamline the entire coal distribution chain from importers to end consumers. This document serves as the master reference for migrating the current React prototype to a full-stack Laravel application.

**Tech Stack:**

- **Backend:** Laravel
- **Frontend:** React with InertiaJS
- **UI Framework:** shadcn/ui + Tailwind CSS 4
- **Database:** MySQL
- **Real-time:** Laravel Reverb / Pusher
- **Queue:** Database
- **Storage:** Local Storage
- **Cache:** File

---

## 1. Project Overview

### 1.1 Business Domain

Coal trading logistics and supply chain management platform connecting:

- Importers → Big Traders → Smaller Traders → End Consumers

### 1.2 Core Value Proposition

- **Transparency:** Limited visibility buyer-seller chain
- **Document Management:** GatePass, Bills, and LPR tracking
- **Payment Tracking:** Multi-status payment monitoring with due dates
- **Real-time Communication:** WhatsApp-style chat with groups, personal, and broadcast
- **Stock Management:** Vessel-wise stock and lifting tracking
- **Network Building:** Business connections and social feed

### 1.3 Key Differentiators

- Role-based deal visibility (limited chain transparency)
- Auto-syncing documents across the chain
- Integrated chat system with deal context
- Mobile-first PWA design
- Offline-first capabilities

---

## 2. User Roles & Permissions

### 2.1 User Types

#### **End User (Consumer)**

- Creates deals as buyer only
- Selects seller to purchase from
- Cannot select buyer (they are the buyer)
- Views only purchase rates
- No sale bill upload capability
- Full access to: Deals, Chat, Payments, Connections

#### **Trader (Middle Chain)**

- Creates deals with both buyer and seller
- Views both purchase and sale rates
- Can upload both purchase and sale bills
- Can adjust stock and lifting
- Full access to all features
- Can use confirmation status for internal operations

#### **GPGO Team (Admin/Port Authority)**

- Uploads LPR (Load Port Reports)
- Manages vessel arrivals and port operations
- Can view all deals for specific vessels
- Administrative access to user management

### 2.2 Permission Matrix

| Feature                 | End User            | Trader               | GPGO Team   |
| ----------------------- | ------------------- | -------------------- | ----------- |
| Create Deal             | ✅ (Buyer only)     | ✅ (Both)            | ❌          |
| View Deal Chain         | Own + Direct Seller | Own + Direct Parties | Vessel-wise |
| Upload GatePass         | ✅                  | ✅                   | ❌          |
| Upload Purchase Bill    | ✅                  | ✅                   | ❌          |
| Upload Sale Bill        | ❌                  | ✅                   | ❌          |
| Upload LPR              | ❌                  | ❌                   | ✅          |
| Set Payment Status      | ❌                  | ✅ (Seller)          | ❌          |
| Adjust Stock            | ❌                  | ✅                   | ✅          |
| Adjust Lifting          | ❌                  | ✅ (Seller)          | ❌          |
| Set Confirmation Status | ❌                  | ✅                   | ❌          |
| Network Post            | ✅                  | ✅                   | ✅          |
| Chat (All Types)        | ✅                  | ✅                   | ✅          |
| View Analytics          | ✅                  | ✅                   | ✅          |

---

## 3. Feature Modules

### 3.1 Authentication & Authorization

#### Features:

- **Registration Flow**

    - Company registration with business details
    - User type selection (End User / Trader)
    - Mobile verification (OTP)
    - Email verification
    - Business document upload (optional)

- **Login System**

    - Mobile/Email + Password
    - OTP-based login
    - Remember me functionality
    - Multi-device session management

- **Profile Management**
    - Company profile (name, address, GST, PAN)
    - Contact information
    - User roles within company
    - Business credentials

#### Laravel Implementation:

```php
// Models
User, Company, Role, Permission

// Middleware
EnsureUserType, CheckCompanyStatus, VerifyMobile

// Policies
UserPolicy, CompanyPolicy, DealPolicy
```

---

### 3.2 Deal Management System

#### 3.2.1 Deal Creation Workflow

**Form Fields:**

- Truck Number (required)
- Vessel Name (dropdown/searchable)
- Buyer (auto-filled or selectable based on role)
- Seller (searchable by company/phone)
- Remarks (optional)
- Auto-timestamp

**Role-Based Logic:**

- **End User:** Buyer = Self, Select Seller only
- **Trader:** Select both Buyer and Seller
- **Chain Propagation:** Deal shared with selected party

**Notification System:**

- If party is on app: In-app notification
- If party not on app: WhatsApp message with deal details

#### 3.2.2 Deal Brief (Detail Page)

**Status Management:**

1. **Sharing Status** (All users)

    - 🟢 Shared
    - 🟠 Pending
    - 🔴 Cancelled

2. **Confirmation Status** (Traders only - internal)
    - ✅ Confirmed (Green) - Operations unlocked
    - 🟠 Pending (Orange) - Awaiting confirmation
    - 🔴 Hold (Red) - Operations paused

**Key Information Display:**

- Truck Number
- Vessel Name
- Buyer & Seller (visual flow: Yellow → Green)
- Direct chat buttons with buyer/seller
- Loading number (visible to direct buyer)
- Creation timestamp

**Document Management:**

- **GatePass** (uploaded by creator, syncs to entire chain)
- **Purchase Bill** (seller's sale bill becomes buyer's purchase bill)
- **Sale Bill** (uploaded by seller, visible only to direct buyer)
- **LPR** (uploaded by GPGO, accessible to all)

**Payment Terms Section:**

- Payment status (Seller-controlled)
    - 🔴 Pending (cannot forward deal)
    - 🟢 Cleared (can share forward)
    - 🟠 Credit (enter due date)
    - 🟡 Partial (enter remaining payment date)
- Due date notifications
- Payment history log

**Rate Management:**

- **Confidential Pricing:**
    - Seller's Sale Rate = Buyer's Purchase Rate
    - Traders see both purchase & sale rates
    - End users see only purchase rate
- Rate per MT (Metric Ton)
- Auto-linking across chain

**Additional Details:**

- LR Number (Lorry Receipt)
- Truck weight details
- Remarks
- Past sellers list (cancellation tracking)

#### 3.2.3 Deal Chain Logic

**Limited Visibility Chain:**

```
Rishi (End User) → Shyam (Trader) → Pawan (Trader) → Ankur (Trader)

Rishi sees: Buyer = Rishi, Seller = Shyam
Shyam sees: Buyer = Rishi, Seller = Pawan
Pawan sees: Buyer = Shyam, Seller = Ankur
Ankur sees: Buyer = Pawan, Seller = [Next Party]
```

**Key Rules:**

- Users only see direct buyer/seller
- No full-chain visibility
- Documents sync based on type (GatePass: all, Bills: direct only)
- Chat available only with direct parties

#### 3.2.4 Deal Cancellation & Reactivation

**Logic:**

1. If buyer changes seller → old deal cancelled, new deal created
2. If buyer re-selects same old seller → reactivate cancelled card
3. Timestamp updates, card moves to top
4. Past sellers tracked in "Past Sellers Section"

**Database Tracking:**

- Deal status history
- Seller change log
- Cancellation reason
- Reactivation timestamp

---

### 3.3 Chat System

#### 3.3.1 Chat Types

**1. Group Chat**

- Company-to-company communication
- Multiple employees can participate
- Example: Punjab Coal ↔ RK Coal
- Initiated from Deal Brief or Chat section

**2. Personal Chat**

- One-on-one between registered users
- Direct messaging
- Initiated from Chat section or Connections

**3. Broadcast**

- WhatsApp-style broadcasts
- One-way communication (no group replies)
- Add numbers or upload Excel sheet
- Users on app receive as DM
- For announcements, alerts, updates

#### 3.3.2 Chat Features

**Search & Filter:**

- Party name
- Truck number
- Vessel name
- Date
- Document name (GatePass, Bill)
- Payment terms

**Message Features:**

- ⏰ **Set Reminders:**

    - Long-press message → Set reminder
    - Options: Later Today, Tomorrow, Custom Date/Time
    - Reminder icon on message
    - Notification trigger at time

- 📌 **Pin Messages:**
    - Pin important messages to top
    - Visible to both parties
    - Track due payments, delivery commitments

**Chat Context:**

- Auto-carries Truck & Vessel name
- Deal reference links
- Document attachments
- Payment status updates

**Media Support:**

- Images
- Documents (PDF)
- Voice notes (future)
- Location sharing (future)

#### 3.3.3 Laravel Implementation

```php
// Models
Chat, Message, ChatParticipant, MessageReminder, PinnedMessage

// Events
MessageSent, MessageRead, ReminderTriggered

// Jobs
SendBroadcastMessage, ProcessMediaUpload, SendChatNotification

// Broadcasting
ChatChannel, UserChannel
```

---

### 3.4 Stock Management

#### 3.4.1 Stock Tab

**Vessel Stock Tracking:**

- Total material per vessel (in MT)
- Visual progress bars:
    - 🔴 Sold Quantity
    - 🟢 Remaining Quantity
- Vessel-wise breakdown

**Add New Vessel:**

- Vessel Name
- Total Quantity (MT)
- Arrival Date
- Port/Unloading Location
- Select Seller Party (open data)

**Vessel Detail View:**

- Toggle between Purchase/Sale parties
- **Purchase View:** Parties user bought from
- **Sale View:** Parties who bought from user
- Display: Party Name, Quantity, Date/Time

#### 3.4.2 Lifting Tab

**Lifting Tracking:**

- Actual dispatch progress (independent of sale)
- Visual indicators:
    - 🟢 Lifted Quantity
    - 🔴 Left Quantity
- Tracks physical material movement

**Adjust Lifting:**

- Add quantity lifted
- Select buyer party
- Add remarks
- Only sellers can adjust

**Auto-Update Logic:**

- If user updated stock, liftings auto-update from deal data
- Manual adjustment for offline stock addition

#### 3.4.3 Database Design

```sql
-- Vessels
id, name, total_quantity, arrived_at, port, unloading_location, company_id, status

-- Stock Transactions
id, vessel_id, company_id, party_id, transaction_type (purchase/sale),
quantity, rate_per_mt, total_amount, date, created_at

-- Liftings
id, vessel_id, company_id, buyer_id, quantity_lifted, date, remarks, created_at

-- Stock Balances (Computed View)
vessel_id, company_id, total_stock, sold_quantity, remaining_quantity,
lifted_quantity, left_to_lift
```

---

### 3.5 Dashboard & Analytics

#### 3.5.1 Analytics Tab

**Loading Overview Chart:**

- Last 5 days data
- Trucks marked as Loaded vs. Cancelled
- Line/Bar chart visualization
- Date range filter

**Stock Overview:**

- Vessel-wise stock levels
- Visual bar indicators (Sold vs. Left)
- Quick stats: Total vessels, Total stock, Active deals

**Key Metrics:**

- Total deals (Today, This Week, This Month)
- Payment summary (Cleared, Pending, Overdue)
- Active trucks count
- Network connections count

#### 3.5.2 Network Tab (Social Feed)

**Post Features:**

- Create posts with text + images (photo only, no video)
- Twitter/LinkedIn-style feed
- Share business announcements, updates, insights
- Visible to user's network within app

**Post Actions:**

- Like/React
- Comment
- Share
- Report (for inappropriate content)

**Feed Algorithm:**

- Chronological from connections
- Filter by connections only (no public feed)
- Load more pagination

#### 3.5.3 Ongoing Trucks Tab

**Real-time Truck Tracking:**

- Trucks currently in transit
- Deal reference
- Current status (Loading, In Transit, Delivered)
- ETA display
- Quick actions (Update Status, Chat)

---

### 3.6 Payment Management

#### 3.6.1 Payment Record Page

**Payment Tracking:**

- All Cleared
- Credit (with due dates)
- Partial (with remaining amount)
- Overdue (highlighted in red)

**Color-coded Status:**

- 🟢 Cleared (all paid)
- 🟠 Credit (due date tracking)
- 🟡 Partial (partial payment received)
- 🔴 Overdue (past due date)

**Payment Details:**

- Deal reference
- Party name
- Amount
- Payment status
- Due date (if applicable)
- Payment history log

**Due Date Alerts:**

- 7 days before due
- 3 days before due
- On due date
- After due (overdue notification)

#### 3.6.2 Payment Workflow

1. Seller uploads Sale Bill
2. Seller sets payment status:
    - Cleared: Payment received
    - Credit: Enter due date
    - Partial: Enter remaining amount + due date
3. If Cleared: Can forward deal
4. If Pending: Cannot forward deal
5. Buyer receives notification
6. Payment tracked in Payment Record

---

### 3.7 Connections Management

#### 3.7.1 Features

**Connection Types:**

- Direct Buyers
- Direct Sellers
- Both (for traders)

**Connection Actions:**

- View profile
- Direct chat
- View deal history
- Add to connections
- Remove connection
- Block user

**Search Functionality:**

- Company name
- Phone number
- Location
- User type (Buyer/Seller/Trader)

**Connection Insights:**

- Total deals together
- Total transaction value
- Payment reliability score
- Last transaction date

---

### 3.8 LPR (Load Port Reports)

#### 3.8.1 Features

**Upload (GPGO Team only):**

- Vessel-wise LPR documents
- Upload date
- Port details
- Quantity details
- Quality parameters (if applicable)

**Access:**

- All users can view LPR for vessels they're dealing with
- Download capability
- Version history

**Notifications:**

- Notify all parties when LPR uploaded
- Update deal brief pages automatically

---

### 3.9 Company Profile

**Information Managed:**

- Company name
- Business registration number
- GST number
- PAN
- Contact information
- Address
- Bank details (for payments)
- User roles within company
- Multiple user accounts per company

---

### 3.10 Team Support

**Support Features:**

- Contact support form
- FAQs section
- Video tutorials
- Report technical issues
- Live chat with support (future)
- Ticket tracking system

---

## 4. Database Schema Design

### 4.1 Core Tables

#### **users**

```sql
id, company_id, name, email, mobile, password,
user_type (end_user/trader/gpgo),
email_verified_at, mobile_verified_at,
remember_token, last_login_at, status, created_at, updated_at
```

#### **companies**

```sql
id, name, legal_name, gst_number, pan_number,
registration_number, address, city, state, pincode,
contact_person, contact_email, contact_mobile,
business_type, status, created_at, updated_at
```

#### **deals**

```sql
id, truck_number, vessel_id, creator_id, creator_company_id,
buyer_id, buyer_company_id, seller_id, seller_company_id,
sharing_status (shared/pending/cancelled),
confirmation_status (confirmed/pending/hold),
lr_number, remarks, loading_number,
parent_deal_id (for chain tracking),
created_at, updated_at, cancelled_at
```

#### **deal_chain**

```sql
id, deal_id, company_id, position_in_chain,
buyer_company_id, seller_company_id,
visible_to_buyer, visible_to_seller,
created_at
```

#### **vessels**

```sql
id, name, arrival_date, port, unloading_location,
total_capacity, status, created_by, created_at, updated_at
```

#### **documents**

```sql
id, deal_id, vessel_id, document_type (gatepass/purchase_bill/sale_bill/lpr),
uploaded_by, uploaded_for_company_id (for bills),
file_path, file_name, file_size, mime_type,
visible_to (json: array of company_ids),
created_at, updated_at
```

#### **payments**

```sql
id, deal_id, buyer_company_id, seller_company_id,
amount, payment_status (pending/cleared/credit/partial),
due_date, remaining_amount, payment_date,
notes, created_by, created_at, updated_at
```

#### **payment_transactions**

```sql
id, payment_id, amount, transaction_type (payment/adjustment),
transaction_date, payment_method, reference_number,
notes, created_by, created_at
```

#### **rates**

```sql
id, deal_id, company_id, rate_type (purchase/sale),
rate_per_mt, quantity_mt, total_amount,
created_by, created_at, updated_at
```

#### **stock**

```sql
id, vessel_id, company_id, total_quantity,
sold_quantity, remaining_quantity,
updated_at
```

#### **stock_transactions**

```sql
id, vessel_id, company_id, party_company_id,
transaction_type (purchase/sale),
quantity, rate_per_mt, total_amount,
date, created_by, created_at
```

#### **liftings**

```sql
id, vessel_id, company_id, buyer_company_id,
quantity_lifted, date, remarks,
created_by, created_at, updated_at
```

#### **chats**

```sql
id, chat_type (group/personal/broadcast),
name (for groups), created_by, created_at, updated_at
```

#### **chat_participants**

```sql
id, chat_id, user_id, company_id, role (admin/member),
joined_at, last_read_at
```

#### **messages**

```sql
id, chat_id, user_id, message_type (text/image/document/system),
content, media_path, deal_reference_id,
is_pinned, pinned_at, created_at, updated_at, deleted_at
```

#### **message_reminders**

```sql
id, message_id, user_id, reminder_time,
is_triggered, triggered_at, created_at
```

#### **connections**

```sql
id, company_id, connected_company_id,
connection_type (buyer/seller/both),
status (active/blocked), created_at, updated_at
```

#### **network_posts**

```sql
id, user_id, company_id, content, image_paths (json),
likes_count, comments_count, created_at, updated_at
```

#### **network_interactions**

```sql
id, post_id, user_id, interaction_type (like/comment/share),
comment_text, created_at
```

#### **notifications**

```sql
id, user_id, company_id, type, title, message,
data (json), read_at, created_at
```

#### **activities**

```sql
id, user_id, company_id, activity_type, description,
related_type, related_id, created_at
```

### 4.2 Indexes & Relationships

**Key Indexes:**

- deals: truck_number, vessel_id, buyer_company_id, seller_company_id, creator_id
- documents: deal_id, document_type, uploaded_by
- messages: chat_id, user_id, created_at
- payments: deal_id, payment_status, due_date
- stock: vessel_id, company_id
- users: email, mobile, company_id

**Foreign Keys:**

- Cascade deletes where appropriate
- Soft deletes for deals, messages, posts
- Audit trails for financial records

---

## 5. Laravel Backend Architecture

### 5.1 Project Structure

```
app/
├── Models/
│   ├── User.php
│   ├── Company.php
│   ├── Deal.php
│   ├── Vessel.php
│   ├── Document.php
│   ├── Payment.php
│   ├── Chat.php
│   ├── Message.php
│   ├── Stock.php
│   ├── Lifting.php
│   ├── Connection.php
│   ├── NetworkPost.php
│   └── ...
├── Http/
│   ├── Controllers/
│   │   ├── Api/ (for mobile apps future)
│   │   ├── DealController.php
│   │   ├── ChatController.php
│   │   ├── StockController.php
│   │   ├── PaymentController.php
│   │   ├── DocumentController.php
│   │   ├── DashboardController.php
│   │   └── ...
│   ├── Middleware/
│   │   ├── EnsureUserType.php
│   │   ├── CheckDealAccess.php
│   │   ├── VerifyMobile.php
│   │   └── LogActivity.php
│   ├── Requests/
│   │   ├── Deal/
│   │   │   ├── CreateDealRequest.php
│   │   │   ├── UpdateDealRequest.php
│   │   │   └── ShareDealRequest.php
│   │   ├── Chat/
│   │   ├── Stock/
│   │   └── ...
│   └── Resources/
│       ├── DealResource.php
│       ├── ChatResource.php
│       ├── MessageResource.php
│       └── ...
├── Services/
│   ├── DealService.php
│   ├── ChainService.php (deal chain logic)
│   ├── DocumentService.php
│   ├── PaymentService.php
│   ├── ChatService.php
│   ├── StockService.php
│   ├── NotificationService.php
│   └── WhatsAppService.php
├── Repositories/
│   ├── DealRepository.php
│   ├── ChatRepository.php
│   ├── StockRepository.php
│   └── ...
├── Events/
│   ├── DealCreated.php
│   ├── DealShared.php
│   ├── DocumentUploaded.php
│   ├── MessageSent.php
│   ├── PaymentStatusChanged.php
│   └── ...
├── Listeners/
│   ├── SendDealNotification.php
│   ├── SendWhatsAppMessage.php
│   ├── SyncDocumentToChain.php
│   ├── UpdateStockOnDeal.php
│   └── ...
├── Jobs/
│   ├── ProcessDocumentUpload.php
│   ├── SendBroadcastMessage.php
│   ├── SendPaymentReminder.php
│   ├── GenerateAnalyticsReport.php
│   └── ...
├── Policies/
│   ├── DealPolicy.php
│   ├── DocumentPolicy.php
│   ├── ChatPolicy.php
│   ├── StockPolicy.php
│   └── ...
├── Observers/
│   ├── DealObserver.php
│   ├── PaymentObserver.php
│   └── ...
└── Traits/
    ├── HasDealChain.php
    ├── HasDocuments.php
    ├── HasPayments.php
    └── Searchable.php
```

### 5.2 Key Services

#### **DealService**

```php
- createDeal($data, $user)
- shareDeal($dealId, $partyId)
- updateDealStatus($dealId, $status)
- setConfirmationStatus($dealId, $status)
- cancelDeal($dealId, $reason)
- reactivateDeal($dealId)
- getDealChain($dealId)
- getVisibleDeals($userId, $filters)
```

#### **ChainService**

```php
- buildChain($dealId)
- getDirectParties($dealId, $companyId)
- checkVisibility($dealId, $companyId)
- propagateDocument($documentId, $documentType)
- getPastSellers($dealId)
```

#### **DocumentService**

```php
- uploadDocument($file, $dealId, $type, $userId)
- syncGatePassToChain($documentId)
- linkSaleToPurchaseBill($documentId)
- deleteDocument($documentId, $userId)
- getDocumentsForDeal($dealId, $companyId)
```

#### **PaymentService**

```php
- setPaymentStatus($dealId, $status, $data)
- recordPayment($paymentId, $amount, $data)
- checkPaymentDue($date)
- sendPaymentReminder($paymentId)
- getPaymentRecords($companyId, $filters)
```

#### **ChatService**

```php
- createChat($type, $participants, $data)
- sendMessage($chatId, $userId, $message)
- pinMessage($messageId)
- setReminder($messageId, $userId, $time)
- broadcastMessage($numbers, $message)
```

#### **StockService**

```php
- addVessel($data)
- updateStock($vesselId, $companyId, $quantity)
- recordTransaction($data)
- adjustLifting($vesselId, $data)
- getStockSummary($companyId)
- getVesselDetails($vesselId, $companyId)
```

#### **NotificationService**

```php
- sendInAppNotification($userId, $data)
- sendWhatsAppNotification($mobile, $data)
- sendEmailNotification($email, $data)
- sendDuePaymentAlert($paymentId)
- markAsRead($notificationId)
```

#### **WhatsAppService**

```php
- sendDealDetails($mobile, $dealData)
- sendDocumentLink($mobile, $documentUrl)
- sendPaymentReminder($mobile, $paymentData)
- sendBroadcast($numbers, $message)
```

---

## 6. InertiaJS Frontend Structure

### 6.1 Pages Structure

```
resources/js/
├── Pages/
│   ├── Auth/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── VerifyMobile.tsx
│   │   └── ForgotPassword.tsx
│   ├── Dashboard/
│   │   ├── Index.tsx (with Analytics, Network, OngoingTrucks tabs)
│   │   └── Menu.tsx
│   ├── Deals/
│   │   ├── Index.tsx (List)
│   │   ├── Create.tsx
│   │   ├── Show.tsx (Detail/Brief)
│   │   └── Components/
│   │       ├── DealCard.tsx
│   │       ├── DealForm.tsx
│   │       ├── DealStatus.tsx
│   │       ├── PaymentTerms.tsx
│   │       ├── DocumentUpload.tsx
│   │       └── RateManagement.tsx
│   ├── Chat/
│   │   ├── Index.tsx (List with tabs: Groups, Personal, Broadcast)
│   │   ├── Room.tsx (Chat interface)
│   │   └── Components/
│   │       ├── ChatList.tsx
│   │       ├── MessageItem.tsx
│   │       ├── MessageInput.tsx
│   │       ├── PinnedMessages.tsx
│   │       └── BroadcastForm.tsx
│   ├── Stock/
│   │   ├── Index.tsx (with Stock and Lifting tabs)
│   │   ├── VesselDetail.tsx
│   │   └── Components/
│   │       ├── VesselCard.tsx
│   │       ├── StockChart.tsx
│   │       ├── AddVesselForm.tsx
│   │       └── AdjustLiftingForm.tsx
│   ├── Payments/
│   │   ├── Index.tsx
│   │   └── Components/
│   │       ├── PaymentCard.tsx
│   │       ├── PaymentFilters.tsx
│   │       └── PaymentHistory.tsx
│   ├── Connections/
│   │   ├── Index.tsx
│   │   └── Components/
│   │       ├── ConnectionCard.tsx
│   │       ├── ConnectionSearch.tsx
│   │       └── ConnectionInsights.tsx
│   ├── Profile/
│   │   ├── Show.tsx
│   │   ├── Edit.tsx
│   │   └── Company.tsx
│   └── Support/
│       ├── Index.tsx
│       ├── FAQ.tsx
│       └── Ticket.tsx
├── Components/
│   ├── Layout/
│   │   ├── MobileLayout.tsx
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── BottomNav.tsx
│   │   └── ThemeToggle.tsx
│   ├── Shared/
│   │   ├── EmptyState.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── SearchInput.tsx
│   │   ├── DateRangePicker.tsx
│   │   └── FileUpload.tsx
│   └── UI/ (shadcn components)
├── Hooks/
│   ├── useAuth.ts
│   ├── useDeals.ts
│   ├── useChat.ts
│   ├── useStock.ts
│   ├── useNotifications.ts
│   ├── useRealtime.ts
│   └── useMobile.ts
├── Lib/
│   ├── api.ts
│   ├── utils.ts
│   ├── constants.ts
│   └── validators.ts
├── Types/
│   ├── models.ts
│   ├── inertia.d.ts
│   └── global.d.ts
└── Stores/
    ├── uiStore.ts (Zustand for client-only state)
    └── cacheStore.ts
```

### 6.2 InertiaJS Data Flow

**From Laravel to React:**

```php
// Laravel Controller
return Inertia::render('Deals/Index', [
    'deals' => DealResource::collection($deals),
    'filters' => $request->only(['status', 'search']),
    'stats' => $dealService->getStats(auth()->user()->company_id)
]);
```

**In React Component:**

```tsx
import { Head, usePage, router } from '@inertiajs/react';

interface Props {
    deals: Deal[];
    filters: Filters;
    stats: Stats;
}

export default function DealsIndex({ deals, filters, stats }: Props) {
    // Component logic
}
```

**Form Submission:**

```tsx
import { useForm } from '@inertiajs/react';

const { data, setData, post, processing, errors } = useForm({
    truck_number: '',
    vessel_id: '',
    seller_id: '',
});

const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    post(route('deals.store'), {
        onSuccess: () => toast.success('Deal created'),
        onError: () => toast.error('Failed to create deal'),
    });
};
```

---

## 7. Real-time Features

### 7.1 Laravel Reverb / Pusher Integration

**Channels:**

```php
// Private Channels
chat.{chatId}
deal.{dealId}
company.{companyId}
user.{userId}

// Presence Channels
chat.{chatId} (for online status)
```

**Events to Broadcast:**

```php
MessageSent → chat.{chatId}
DealUpdated → deal.{dealId}, company.{companyId}
DocumentUploaded → deal.{dealId} (GatePass sync)
PaymentStatusChanged → company.{buyerId}, company.{sellerId}
NotificationCreated → user.{userId}
UserTyping → chat.{chatId}
```

**Frontend Subscription:**

```tsx
import Echo from 'laravel-echo';

// Subscribe to chat
window.Echo.private(`chat.${chatId}`).listen('MessageSent', (e) => {
    appendMessage(e.message);
});

// Subscribe to deal updates
window.Echo.private(`deal.${dealId}`)
    .listen('DealUpdated', (e) => {
        refreshDeal(e.deal);
    })
    .listen('DocumentUploaded', (e) => {
        if (e.document.type === 'gatepass') {
            showNotification('GatePass uploaded!');
            refreshDocuments();
        }
    });
```

### 7.2 Real-time Features List

- Live chat messaging
- Typing indicators
- Online/offline status
- Deal status updates
- Document upload notifications
- Payment status changes
- New connection requests
- Network post interactions
- Due payment alerts

---

## 8. File Storage & Document Management

### 8.1 Storage Structure

```
storage/app/
├── public/
│   ├── documents/
│   │   ├── gatepasses/
│   │   │   └── {year}/{month}/{deal_id}/
│   │   ├── bills/
│   │   │   ├── purchase/
│   │   │   └── sale/
│   │   └── lpr/
│   │       └── {vessel_id}/
│   ├── chat/
│   │   ├── images/
│   │   └── documents/
│   ├── network/
│   │   └── posts/
│   └── profile/
│       ├── avatars/
│       └── company_logos/
```

### 8.2 Document Handling

**Upload Process:**

1. Validate file (type, size, security)
2. Generate unique filename
3. Store in appropriate directory
4. Create database record
5. Trigger sync events (for GatePass)
6. Send notifications to relevant parties

**Security:**

- Signed URLs for private documents
- Access control via policies
- Virus scanning (ClamAV)
- File type validation
- Size limits

**AWS S3 (Production):**

```php
// config/filesystems.php
's3' => [
    'driver' => 's3',
    'key' => env('AWS_ACCESS_KEY_ID'),
    'secret' => env('AWS_SECRET_ACCESS_KEY'),
    'region' => env('AWS_DEFAULT_REGION'),
    'bucket' => env('AWS_BUCKET'),
]
```

---

## 9. API Design (for Future Mobile Apps)

### 9.1 RESTful API Endpoints

**Authentication:**

```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh
POST   /api/auth/verify-mobile
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
```

**Deals:**

```
GET    /api/deals
POST   /api/deals
GET    /api/deals/{id}
PUT    /api/deals/{id}
DELETE /api/deals/{id}
POST   /api/deals/{id}/share
POST   /api/deals/{id}/cancel
PUT    /api/deals/{id}/confirmation-status
PUT    /api/deals/{id}/sharing-status
GET    /api/deals/{id}/chain
GET    /api/deals/{id}/documents
POST   /api/deals/{id}/documents
```

**Documents:**

```
GET    /api/documents/{id}
POST   /api/documents
DELETE /api/documents/{id}
GET    /api/documents/{id}/download
```

**Chat:**

```
GET    /api/chats
POST   /api/chats
GET    /api/chats/{id}
GET    /api/chats/{id}/messages
POST   /api/chats/{id}/messages
PUT    /api/messages/{id}/pin
POST   /api/messages/{id}/reminder
POST   /api/chats/broadcast
```

**Stock:**

```
GET    /api/stock
POST   /api/stock/vessels
GET    /api/stock/vessels/{id}
PUT    /api/stock/vessels/{id}
POST   /api/stock/transactions
POST   /api/stock/liftings
GET    /api/stock/summary
```

**Payments:**

```
GET    /api/payments
GET    /api/payments/{id}
PUT    /api/payments/{id}/status
POST   /api/payments/{id}/transactions
GET    /api/payments/overdue
```

**Dashboard:**

```
GET    /api/dashboard/analytics
GET    /api/dashboard/network-feed
POST   /api/dashboard/posts
GET    /api/dashboard/ongoing-trucks
```

**Connections:**

```
GET    /api/connections
POST   /api/connections
DELETE /api/connections/{id}
POST   /api/connections/{id}/block
```

**Notifications:**

```
GET    /api/notifications
PUT    /api/notifications/{id}/read
PUT    /api/notifications/read-all
```

### 9.2 API Response Format

```json
{
    "success": true,
    "message": "Operation successful",
    "data": { ... },
    "meta": {
        "current_page": 1,
        "total": 100,
        "per_page": 15
    }
}
```

**Error Response:**

```json
{
    "success": false,
    "message": "Validation failed",
    "errors": {
        "truck_number": ["The truck number field is required."]
    }
}
```

---

## 10. Security Considerations

### 10.1 Authentication & Authorization

- **JWT tokens** for API authentication
- **Sanctum** for SPA authentication
- **2FA** via SMS for sensitive operations
- **Session management** with timeout
- **Device tracking** for security

### 10.2 Data Security

- **Role-based access control** (RBAC)
- **Policy-based authorization** for all resources
- **Chain visibility enforcement** at query level
- **Encrypted sensitive data** (bank details, etc.)
- **Audit trails** for all critical operations

### 10.3 Application Security

- **CSRF protection** on all forms
- **XSS prevention** via proper escaping
- **SQL injection prevention** via Eloquent ORM
- **Rate limiting** on API endpoints
- **File upload validation** and virus scanning

### 10.4 Privacy

- **Limited chain visibility** enforced at DB level
- **Rate confidentiality** maintained
- **Document access control** via policies
- **GDPR compliance** (data export, deletion)

---

## 11. Performance Optimization

### 11.1 Database

- **Proper indexing** on foreign keys and search columns
- **Query optimization** with eager loading
- **Database query caching** for frequently accessed data
- **Read replicas** for scalability

### 11.2 Caching Strategy

```php
// Cache keys
deals:{company_id}:{filters_hash}
stock:{vessel_id}:{company_id}
chat:{chat_id}:messages:{page}
dashboard:{company_id}:analytics:{date}
```

**Cache Invalidation:**

- On deal update
- On document upload
- On payment status change
- On stock update

### 11.3 Frontend Optimization

- **Code splitting** with React.lazy
- **Image optimization** with lazy loading
- **Virtual scrolling** for large lists
- **Service worker** for offline support
- **CDN** for static assets

### 11.4 Queue Jobs

**Async Operations:**

- Document processing
- Email/WhatsApp sending
- Analytics generation
- Notification sending
- Report generation

---

## 12. Testing Strategy

### 12.1 Backend Testing

**Unit Tests:**

```php
DealServiceTest
ChainServiceTest
DocumentServiceTest
PaymentServiceTest
```

**Feature Tests:**

```php
DealCreationTest
DealSharingTest
DocumentUploadTest
ChatMessagingTest
StockManagementTest
PaymentTrackingTest
```

**Integration Tests:**

- Deal chain propagation
- Document sync across chain
- Payment workflow
- Real-time broadcasting

### 12.2 Frontend Testing

**Component Tests:**

- DealCard render and interactions
- ChatRoom message sending
- StockPage data display

**E2E Tests (Cypress/Playwright):**

- Complete deal creation flow
- Chat conversation
- Document upload and sync
- Payment status update

---

## 13. Deployment Architecture

### 13.1 Infrastructure

**Production Stack:**

```
- Web Server: Nginx
- App Server: PHP-FPM 8.2
- Database: MySQL 8.0 (RDS)
- Cache: Redis (ElastiCache)
- Queue: Redis
- Storage: AWS S3
- CDN: CloudFront
- Real-time: Laravel Reverb / Pusher
```

**Environments:**

- Development (local)
- Staging (AWS EC2)
- Production (AWS / DigitalOcean)

### 13.2 CI/CD Pipeline

```yaml
# GitHub Actions / GitLab CI
- Run tests
- Build assets (npm run build)
- Deploy to staging
- Run smoke tests
- Deploy to production (manual approval)
```

### 13.3 Monitoring

- **Application:** Laravel Telescope, Sentry
- **Performance:** New Relic, DataDog
- **Logs:** CloudWatch, ELK Stack
- **Uptime:** Pingdom, UptimeRobot

---

## 14. Progressive Web App (PWA)

### 14.1 PWA Features

- **Install prompt** for add to home screen
- **Offline support** with service worker
- **Background sync** for chat messages
- **Push notifications**
- **App-like experience** on mobile

### 14.2 Service Worker Strategy

**Cache-First Strategy:**

- Static assets (CSS, JS, images)
- UI components

**Network-First Strategy:**

- API calls
- Real-time data

**Background Sync:**

- Queue failed messages
- Retry when online

---

## 15. WhatsApp Integration

### 15.1 WhatsApp Business API

**Use Cases:**

- Send deal details to offline users
- Payment reminders
- Document upload notifications
- Delivery updates
- Broadcast messages

**Implementation:**

```php
// Using Twilio / Vonage / Meta API
WhatsAppService::send([
    'to' => $mobile,
    'template' => 'deal_shared',
    'parameters' => [
        'truck_number' => $deal->truck_number,
        'vessel_name' => $deal->vessel->name,
        'buyer' => $deal->buyer->name,
        'seller' => $deal->seller->name
    ]
]);
```

---

## 16. Migration Plan from Prototype

### 16.1 Phase 1: Foundation (Weeks 1-2)

- Setup Laravel project
- Install InertiaJS + React
- Setup shadcn/ui components
- Database schema migration
- Authentication system

### 16.2 Phase 2: Core Features (Weeks 3-5)

- Deal management system
- Deal chain logic implementation
- Document upload system
- Basic chat functionality

### 16.3 Phase 3: Advanced Features (Weeks 6-8)

- Stock management
- Payment tracking
- Advanced chat (reminders, pins, broadcast)
- Network feed
- Analytics dashboard

### 16.4 Phase 4: Integration & Polish (Weeks 9-10)

- Real-time features (Laravel Reverb)
- WhatsApp integration
- Push notifications
- Performance optimization
- Testing

### 16.5 Phase 5: Deployment (Week 11-12)

- Staging deployment
- User acceptance testing
- Production deployment
- Monitoring setup
- Documentation

---

## 17. Future Enhancements

### 17.1 Short-term (3-6 months)

- **Mobile apps** (React Native with same backend)
- **Advanced analytics** with ML insights
- **Payment gateway integration** (Razorpay, Stripe)
- **E-invoicing** integration
- **GPS tracking** for trucks

### 17.2 Long-term (6-12 months)

- **AI-powered** deal recommendations
- **Credit scoring** system for parties
- **Automated billing** based on GatePass
- **Marketplace** for coal trading
- **Integration** with port systems
- **Blockchain** for document verification
- **Multi-language** support
- **Multi-currency** support

---

## 18. Key Technical Decisions

### 18.1 Why Laravel + InertiaJS?

- **InertiaJS** provides SPA experience without API complexity
- **Laravel** offers robust backend with excellent ecosystem
- **React** enables code reuse from prototype
- **Server-side rendering** benefits via Inertia SSR
- **Shared state** management between server and client

### 18.2 Why shadcn/ui?

- **Consistent** with prototype design
- **Customizable** components
- **Accessible** by default
- **Tailwind CSS** integration
- **Type-safe** with TypeScript

### 18.3 Why MySQL?

- **Relational data** fits perfectly
- **ACID compliance** for financial transactions
- **Mature ecosystem** with excellent Laravel support
- **Scalable** with read replicas
- **Cost-effective** compared to alternatives

---

## 19. Development Team Structure

### 19.1 Required Roles

**Backend Developer (Laravel)**

- API development
- Business logic implementation
- Database design
- Real-time features

**Frontend Developer (React + InertiaJS)**

- UI component development
- InertiaJS integration
- State management
- Responsive design

**Full-stack Developer**

- Bridge backend and frontend
- End-to-end feature implementation

**DevOps Engineer**

- Infrastructure setup
- CI/CD pipeline
- Monitoring
- Security

**QA Engineer**

- Test case creation
- Manual testing
- Automated testing
- Bug reporting

**UI/UX Designer**

- Design refinement
- User flow optimization
- Prototype creation

### 19.2 Estimated Timeline

- **2 Backend Developers:** 10-12 weeks
- **2 Frontend Developers:** 10-12 weeks
- **1 Full-stack Developer:** Throughout
- **1 DevOps:** Part-time (2-3 weeks)
- **1 QA:** Weeks 8-12

---

## 20. Success Metrics

### 20.1 Technical Metrics

- **Page load time:** < 2 seconds
- **API response time:** < 200ms (p95)
- **Uptime:** 99.9%
- **Error rate:** < 0.1%
- **Mobile performance score:** > 90

### 20.2 Business Metrics

- **User adoption rate**
- **Daily active users (DAU)**
- **Deals created per day**
- **Documents uploaded per day**
- **Chat messages sent**
- **Payment tracking usage**
- **User retention rate**

### 20.3 User Experience Metrics

- **Time to create deal:** < 2 minutes
- **Document upload success rate:** > 95%
- **Chat message delivery:** < 1 second
- **User satisfaction score:** > 4.5/5

---

## Conclusion

This comprehensive plan provides a complete roadmap for developing Growso Business Studio as a full-stack Laravel application with InertiaJS and React. The platform is designed to revolutionize coal trading logistics by providing transparency, efficient communication, and streamlined operations.

**Key Success Factors:**

1. **Role-based limited visibility** ensures privacy
2. **Real-time synchronization** improves efficiency
3. **Integrated chat** reduces external communication overhead
4. **Comprehensive payment tracking** improves cash flow
5. **Mobile-first design** ensures accessibility
6. **Scalable architecture** supports future growth

The migration from the prototype should be systematic, following the phased approach outlined, with continuous testing and user feedback integration. The result will be a production-ready, scalable, and maintainable platform that serves the coal trading industry effectively.

---

## Appendix

### A. Glossary

- **MT:** Metric Ton (unit of measurement for coal)
- **LR:** Lorry Receipt (transport document)
- **GatePass:** Document issued after truck loading with final weight
- **LPR:** Load Port Report (vessel arrival and unloading details)
- **GPGO:** Ground Port and Ground Operations team
- **Chain:** Sequence of buyers and sellers in a deal

### B. References

- Laravel Documentation: https://laravel.com/docs
- InertiaJS Documentation: https://inertiajs.com
- shadcn/ui: https://ui.shadcn.com
- React Documentation: https://react.dev
- Tailwind CSS: https://tailwindcss.com

### C. Contact & Support

For questions regarding this plan, contact the development team lead or project manager.

---

**Document Version:** 1.0
**Last Updated:** December 2, 2025
**Next Review:** Before Phase 1 kickoff
