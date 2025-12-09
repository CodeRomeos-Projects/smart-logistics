# MVP Implementation Plan - Growso Business Studio

## Architecture Overview

**Patterns & Principles:**

- Repository Pattern for data access layer
- Action/Service classes for business logic (keeps controllers clean)
- Form Requests for validation
- API Resources for data transformation
- Events & Listeners for decoupled operations
- Database transactions for data integrity
- SOLID principles throughout
- Proper naming conventions (PSR-12)

**Project Structure:**

```
app/
├── Actions/          # Business logic actions
├── Repositories/     # Data access layer
├── Http/
│   ├── Controllers/ # Thin controllers
│   ├── Requests/    # Form validation
│   └── Resources/   # API resources
├── Events/          # Domain events
├── Listeners/       # Event handlers
└── Models/          # Eloquent models
```

---

## Phase 1: Foundation & Authentication

### Step 1: Registration System

**1.1 Database Schema**

- Migration: `create_companies_table` (enhance existing)
    - Add: `registration_type` (new/existing), `verification_status`, `verification_document_path`
- Migration: `create_company_members_table`
    - Fields: `company_id`, `user_id`, `role` (admin/employee), `designation`, `status` (pending/approved/rejected), `requested_at`, `approved_at`
- Migration: `create_company_ownership_transfers_table`
    - Fields: `company_id`, `from_user_id`, `to_user_id`, `status`, `requested_at`, `completed_at`

**1.2 Models**

- `Company` model with relationships:
    - `members()` - hasMany CompanyMember
    - `admin()` - belongsTo User (where role = admin)
    - `pendingMembers()` - hasMany CompanyMember (where status = pending)
- `CompanyMember` model
- `CompanyOwnershipTransfer` model

**1.3 Repositories**

- `CompanyRepository` - `findByName()`, `create()`, `update()`, `findOrCreateByName()`
- `CompanyMemberRepository` - `createMemberRequest()`, `approveMember()`, `rejectMember()`

**1.4 Actions**

- `RegisterUserAction` - Main registration logic
    - Check if company exists (auto-suggest)
    - Handle new company vs existing company
    - Handle document upload (business card/Aadhar)
    - Set admin role for first user
    - Create pending member request for existing companies
- `UploadVerificationDocumentAction` - Handle document upload and storage
- `RequestCompanyMembershipAction` - Create membership request
- `ApproveCompanyMemberAction` - Approve/reject membership

**1.5 Form Requests**

- `RegisterRequest` - Validate: name, phone, company_name, designation, document (conditional)
- `CompanyMemberRequest` - Validate membership request

**1.6 Events**

- `UserRegistered` - Triggered after registration
- `CompanyMemberRequested` - When employee requests to join
- `CompanyMemberApproved` - When admin approves

**1.7 Listeners**

- `SendVerificationOTP` - Send OTP to phone
- `NotifyCompanyAdmin` - Notify admin of new member request
- `SendApprovalNotification` - Notify user of approval

**1.8 Controllers**

- `Auth/RegisterController@show` - Show registration form
- `Auth/RegisterController@store` - Process registration
- `CompanyController@search` - Auto-suggest company names (AJAX)

**1.9 Frontend Pages**

- `Pages/Auth/Register.tsx` - Registration form with:
    - Name, Phone, Company Name (with autocomplete)
    - "New Registration" option
    - Document upload (business card/Aadhar) - conditional
    - Designation field (if joining existing company)
- Component: `CompanySearchInput.tsx` - Autocomplete component

**1.10 Routes**

- `GET /register` - Show registration form
- `POST /register` - Process registration
- `GET /api/companies/search` - Company name autocomplete

---

### Step 2: Login System

**2.1 Database Schema**

- Migration: `add_login_fields_to_users_table`
    - `last_login_at`, `login_count`, `device_info` (JSON)

**2.2 Actions**

- `LoginUserAction` - Handle authentication
- `SendOTPLoginAction` - Generate and send OTP
- `VerifyOTPLoginAction` - Verify OTP and login

**2.3 Form Requests**

- `LoginRequest` - Validate email/phone + password
- `OTPLoginRequest` - Validate phone number
- `VerifyOTPRequest` - Validate OTP code

**2.4 Controllers**

- `Auth/LoginController@show` - Show login form
- `Auth/LoginController@store` - Process login
- `Auth/OTPLoginController@send` - Send OTP
- `Auth/OTPLoginController@verify` - Verify OTP

**2.5 Frontend Pages**

- `Pages/Auth/Login.tsx` - Login form (email/phone + password)
- `Pages/Auth/OTPLogin.tsx` - OTP login flow

**2.6 Routes**

- `GET /login` - Show login form
- `POST /login` - Process login
- `POST /login/otp/send` - Send OTP
- `POST /login/otp/verify` - Verify OTP

---

## Phase 2: Core Features

### Step 3: User Posts Feature (Network Posts)

**3.1 Database Schema**

- Migration: `create_network_posts_table`
    - Fields: `user_id`, `company_id`, `content`, `image_paths` (JSON), `likes_count`, `comments_count`, `created_at`, `updated_at`
- Migration: `create_network_post_interactions_table`
    - Fields: `post_id`, `user_id`, `interaction_type` (like/comment/share), `comment_text`, `created_at`

**3.2 Models**

- `NetworkPost` model with relationships:
    - `user()`, `company()`, `interactions()`, `likes()`, `comments()`
- `NetworkPostInteraction` model

**3.3 Repositories**

- `NetworkPostRepository` - `create()`, `getFeed()`, `getByCompany()`, `like()`, `comment()`, `share()`

**3.4 Actions**

- `CreatePostAction` - Create network post with image upload
- `LikePostAction` - Toggle like on post
- `CommentPostAction` - Add comment
- `SharePostAction` - Share post

**3.5 Form Requests**

- `CreatePostRequest` - Validate content, images (max 5, image only)
- `CommentRequest` - Validate comment text

**3.6 Events**

- `PostCreated` - When new post created
- `PostLiked` - When post liked
- `PostCommented` - When comment added

**3.7 Resources**

- `NetworkPostResource` - Transform post data
- `NetworkPostInteractionResource` - Transform interaction data

**3.8 Controllers**

- `NetworkPostController@index` - Get feed (connections only)
- `NetworkPostController@store` - Create post
- `NetworkPostController@like` - Like/unlike post
- `NetworkPostController@comment` - Add comment
- `NetworkPostController@share` - Share post

**3.9 Frontend Pages**

- `Pages/Network/Index.tsx` - Feed page with:
    - Post creation form (text + image upload)
    - Post list (chronological)
    - Like, comment, share buttons
- Components:
    - `PostCard.tsx` - Individual post display
    - `PostForm.tsx` - Create post form
    - `CommentSection.tsx` - Comments display

**3.10 Routes**

- `GET /network` - Network feed
- `POST /network/posts` - Create post
- `POST /network/posts/{id}/like` - Like post
- `POST /network/posts/{id}/comment` - Comment
- `POST /network/posts/{id}/share` - Share

---

### Step 4: Create Deal

**4.1 Database Schema**

- Migration: `create_vessels_table`
    - Fields: `name`, `arrival_date`, `port`, `unloading_location`, `total_capacity`, `status`, `created_by`
- Migration: `create_deals_table`
    - Fields: `truck_number`, `vessel_id`, `creator_id`, `creator_company_id`, `buyer_id`, `buyer_company_id`, `seller_id`, `seller_company_id`, `sharing_status` (shared/pending/cancelled), `confirmation_status` (confirmed/pending/hold), `lr_number`, `remarks`, `loading_number`, `parent_deal_id`, `cancelled_at`
- Migration: `create_deal_chain_table`
    - Fields: `deal_id`, `company_id`, `position_in_chain`, `buyer_company_id`, `seller_company_id`, `visible_to_buyer`, `visible_to_seller`

**4.2 Models**

- `Vessel` model
- `Deal` model with relationships:
    - `vessel()`, `creator()`, `buyer()`, `seller()`, `chain()`, `parentDeal()`, `childDeals()`
- `DealChain` model

**4.3 Repositories**

- `VesselRepository` - `search()`, `findOrCreate()`, `getAll()`
- `DealRepository` - `create()`, `getByCompany()`, `getChain()`, `cancel()`, `reactivate()`
- `DealChainRepository` - `buildChain()`, `getVisibleDeals()`

**4.4 Actions**

- `CreateDealAction` - Main deal creation logic
    - Validate role (End User = buyer only, Trader = both)
    - Auto-fill buyer for End Users
    - Create deal record
    - Build chain entry
    - Send notifications (in-app or WhatsApp)
- `ShareDealAction` - Share deal with party
- `CancelDealAction` - Cancel deal
- `ReactivateDealAction` - Reactivate cancelled deal

**4.5 Form Requests**

- `CreateDealRequest` - Validate: truck_number, vessel_id, seller_id (buyer auto-filled for End Users)
- `ShareDealRequest` - Validate: deal_id, party_id

**4.6 Events**

- `DealCreated` - When deal created
- `DealShared` - When deal shared
- `DealCancelled` - When deal cancelled

**4.7 Listeners**

- `SendDealNotification` - Send in-app notification
- `SendWhatsAppDealNotification` - Send WhatsApp if user not on app
- `UpdateDealChain` - Update chain visibility

**4.8 Resources**

- `DealResource` - Transform deal data with chain visibility
- `VesselResource` - Transform vessel data

**4.9 Controllers**

- `DealController@index` - List deals (with filters)
- `DealController@create` - Show create form
- `DealController@store` - Create deal
- `DealController@show` - Deal detail page
- `VesselController@search` - Search vessels (AJAX)

**4.10 Frontend Pages**

- `Pages/Deals/Index.tsx` - Deal list with filters
- `Pages/Deals/Create.tsx` - Create deal form:
    - Truck Number (required)
    - Vessel Name (searchable dropdown)
    - Buyer (auto-filled for End Users, selectable for Traders)
    - Seller (searchable by company/phone)
    - Remarks (optional)
- Components:
    - `DealCard.tsx` - Deal card display
    - `DealForm.tsx` - Deal creation form
    - `VesselSearch.tsx` - Vessel search component

**4.11 Routes**

- `GET /deals` - List deals
- `GET /deals/create` - Show create form
- `POST /deals` - Create deal
- `GET /deals/{id}` - Deal detail
- `GET /api/vessels/search` - Search vessels

---

### Step 5: View Deal Chain

**5.1 Actions**

- `GetDealChainAction` - Get visible chain for user
    - Implement limited visibility logic
    - Only show direct buyer/seller

**5.2 Resources**

- `DealChainResource` - Transform chain data (limited visibility)

**5.3 Controllers**

- `DealController@chain` - Get deal chain

**5.4 Frontend Pages**

- `Pages/Deals/Show.tsx` - Deal detail page showing:
    - Buyer & Seller (visual flow)
    - Chain position indicator
    - Limited visibility notice
- Components:
    - `DealChainVisualization.tsx` - Visual chain display

**5.5 Routes**

- `GET /deals/{id}/chain` - Get deal chain

---

### Step 6: Upload GatePass

**6.1 Database Schema**

- Migration: `create_documents_table`
    - Fields: `deal_id`, `vessel_id`, `document_type` (gatepass/purchase_bill/sale_bill/lpr), `uploaded_by`, `uploaded_for_company_id`, `file_path`, `file_name`, `file_size`, `mime_type`, `visible_to` (JSON), `created_at`

**6.2 Models**

- `Document` model with relationships:
    - `deal()`, `vessel()`, `uploadedBy()`, `uploadedForCompany()`

**6.3 Repositories**

- `DocumentRepository` - `create()`, `getByDeal()`, `getByType()`, `syncToChain()`

**6.4 Actions**

- `UploadGatePassAction` - Upload GatePass document
    - Validate file (PDF/image)
    - Store file
    - Create document record
    - Sync to entire chain (all parties)
- `SyncDocumentToChainAction` - Sync GatePass to all chain parties

**6.5 Form Requests**

- `UploadGatePassRequest` - Validate: deal_id, file (required, PDF/image, max size)

**6.6 Events**

- `GatePassUploaded` - When GatePass uploaded
- `DocumentSynced` - When document synced to chain

**6.7 Listeners**

- `NotifyChainOfGatePass` - Notify all chain parties
- `UpdateDealWithDocument` - Update deal record

**6.8 Resources**

- `DocumentResource` - Transform document data

**6.9 Controllers**

- `DocumentController@uploadGatePass` - Upload GatePass

**6.10 Frontend Pages**

- `Pages/Deals/Show.tsx` - Add GatePass upload section
- Components:
    - `DocumentUpload.tsx` - File upload component
    - `DocumentList.tsx` - Display documents

**6.11 Routes**

- `POST /deals/{id}/documents/gatepass` - Upload GatePass

---

### Step 7: Upload Purchase Bill

**7.1 Actions**

- `UploadPurchaseBillAction` - Upload purchase bill
    - Link seller's sale bill as buyer's purchase bill
    - Visible only to direct buyer
    - Auto-link if sale bill exists

**7.2 Form Requests**

- `UploadPurchaseBillRequest` - Validate: deal_id, file

**7.3 Events**

- `PurchaseBillUploaded` - When purchase bill uploaded

**7.4 Controllers**

- `DocumentController@uploadPurchaseBill` - Upload purchase bill

**7.5 Frontend Pages**

- `Pages/Deals/Show.tsx` - Add Purchase Bill section (buyer only)

**7.6 Routes**

- `POST /deals/{id}/documents/purchase-bill` - Upload purchase bill

---

### Step 8: Upload Sale Bill

**8.1 Actions**

- `UploadSaleBillAction` - Upload sale bill
    - Only sellers can upload
    - Auto-create purchase bill for buyer
    - Visible only to direct buyer

**8.2 Form Requests**

- `UploadSaleBillRequest` - Validate: deal_id, file, rate_per_mt (optional)

**8.3 Events**

- `SaleBillUploaded` - When sale bill uploaded
- `PurchaseBillLinked` - When purchase bill auto-created

**8.4 Controllers**

- `DocumentController@uploadSaleBill` - Upload sale bill

**8.5 Frontend Pages**

- `Pages/Deals/Show.tsx` - Add Sale Bill section (seller only)

**8.6 Routes**

- `POST /deals/{id}/documents/sale-bill` - Upload sale bill

---

### Step 9: Upload LPR (Load Port Reports)

**9.1 Middleware**

- `EnsureGPGOUser` - Check if user is GPGO team member

**9.2 Actions**

- `UploadLPRAction` - Upload LPR (GPGO only)
    - Validate GPGO role
    - Link to vessel
    - Notify all parties dealing with vessel

**9.3 Form Requests**

- `UploadLPRRequest` - Validate: vessel_id, file

**9.4 Events**

- `LPRUploaded` - When LPR uploaded

**9.5 Listeners**

- `NotifyVesselParties` - Notify all parties

**9.6 Controllers**

- `DocumentController@uploadLPR` - Upload LPR (with GPGO middleware)

**9.7 Frontend Pages**

- `Pages/Documents/UploadLPR.tsx` - LPR upload form (GPGO only)

**9.8 Routes**

- `POST /documents/lpr` - Upload LPR (GPGO middleware)

---

### Step 10: Set Payment Status

**10.1 Database Schema**

- Migration: `create_payments_table`
    - Fields: `deal_id`, `buyer_company_id`, `seller_company_id`, `amount`, `payment_status` (pending/cleared/credit/partial), `due_date`, `remaining_amount`, `payment_date`, `notes`, `created_by`
- Migration: `create_payment_transactions_table`
    - Fields: `payment_id`, `amount`, `transaction_type`, `transaction_date`, `payment_method`, `reference_number`, `notes`, `created_by`

**10.2 Models**

- `Payment` model with relationships:
    - `deal()`, `buyerCompany()`, `sellerCompany()`, `transactions()`
- `PaymentTransaction` model

**10.3 Repositories**

- `PaymentRepository` - `create()`, `updateStatus()`, `getByCompany()`, `getOverdue()`, `recordTransaction()`

**10.4 Actions**

- `SetPaymentStatusAction` - Set payment status (seller only)
    - Validate seller role
    - Update payment status
    - Handle due dates for credit/partial
    - Check if deal can be forwarded (cleared only)
- `RecordPaymentTransactionAction` - Record payment transaction

**10.5 Form Requests**

- `SetPaymentStatusRequest` - Validate: deal_id, payment_status, due_date (conditional), remaining_amount (conditional)

**10.6 Events**

- `PaymentStatusChanged` - When status changed
- `PaymentDueSoon` - When due date approaching

**10.7 Listeners**

- `NotifyBuyerOfPaymentStatus` - Notify buyer
- `SchedulePaymentReminder` - Schedule reminders

**10.8 Resources**

- `PaymentResource` - Transform payment data

**10.9 Controllers**

- `PaymentController@updateStatus` - Update payment status
- `PaymentController@index` - List payments (with filters)

**10.10 Frontend Pages**

- `Pages/Deals/Show.tsx` - Payment Terms section:
    - Status selector (Pending/Cleared/Credit/Partial)
    - Due date picker (for credit/partial)
    - Payment history
- `Pages/Payments/Index.tsx` - Payment records page:
    - Filters: All, Cleared, Credit, Partial, Overdue
    - Color-coded status
- Components:
    - `PaymentStatusSelector.tsx` - Status selection
    - `PaymentCard.tsx` - Payment card display

**10.11 Routes**

- `PUT /deals/{id}/payment-status` - Update payment status
- `GET /payments` - List payments

---

### Step 11: Chat System

**11.1 Database Schema**

- Migration: `create_chats_table`
    - Fields: `chat_type` (group/personal/broadcast), `name`, `created_by`
- Migration: `create_chat_participants_table`
    - Fields: `chat_id`, `user_id`, `company_id`, `role` (admin/member), `joined_at`, `last_read_at`
- Migration: `create_messages_table`
    - Fields: `chat_id`, `user_id`, `message_type` (text/image/document/system), `content`, `media_path`, `deal_reference_id`, `is_pinned`, `pinned_at`, `deleted_at`
- Migration: `create_message_reminders_table`
    - Fields: `message_id`, `user_id`, `reminder_time`, `is_triggered`, `triggered_at`

**11.2 Models**

- `Chat` model with relationships:
    - `participants()`, `messages()`, `creator()`
- `ChatParticipant` model
- `Message` model with relationships:
    - `chat()`, `user()`, `deal()`, `reminders()`
- `MessageReminder` model

**11.3 Repositories**

- `ChatRepository` - `create()`, `getUserChats()`, `getOrCreatePersonalChat()`, `createGroupChat()`
- `MessageRepository` - `create()`, `getByChat()`, `pin()`, `setReminder()`, `search()`

**11.4 Actions**

- `CreateChatAction` - Create chat (group/personal)
- `SendMessageAction` - Send message
- `PinMessageAction` - Pin message
- `SetMessageReminderAction` - Set reminder
- `CreateBroadcastAction` - Create broadcast (upload Excel or add numbers)

**11.5 Form Requests**

- `CreateChatRequest` - Validate: chat_type, participants, name (for groups)
- `SendMessageRequest` - Validate: chat_id, content, media (optional), deal_reference_id (optional)
- `PinMessageRequest` - Validate: message_id
- `SetReminderRequest` - Validate: message_id, reminder_time

**11.6 Events**

- `MessageSent` - When message sent
- `MessagePinned` - When message pinned
- `ReminderTriggered` - When reminder time reached

**11.7 Listeners**

- `BroadcastMessage` - Broadcast via Reverb
- `SendPushNotification` - Send push notification
- `TriggerReminder` - Trigger reminder notification

**11.8 Resources**

- `ChatResource` - Transform chat data
- `MessageResource` - Transform message data

**11.9 Controllers**

- `ChatController@index` - List chats (Groups, Personal, Broadcast tabs)
- `ChatController@store` - Create chat
- `ChatController@show` - Chat room
- `MessageController@store` - Send message
- `MessageController@pin` - Pin message
- `MessageController@setReminder` - Set reminder
- `MessageController@search` - Search messages

**11.10 Frontend Pages**

- `Pages/Chat/Index.tsx` - Chat list with tabs:
    - Groups, Personal, Broadcast
    - Search functionality
- `Pages/Chat/Room.tsx` - Chat interface:
    - Message list
    - Message input
    - Pin messages section
    - Reminder setting (long-press)
- Components:
    - `ChatList.tsx` - Chat list component
    - `MessageItem.tsx` - Individual message
    - `MessageInput.tsx` - Message input with media
    - `PinnedMessages.tsx` - Pinned messages display
    - `BroadcastForm.tsx` - Broadcast creation form

**11.11 Routes**

- `GET /chat` - List chats
- `POST /chat` - Create chat
- `GET /chat/{id}` - Chat room
- `POST /chat/{id}/messages` - Send message
- `PUT /messages/{id}/pin` - Pin message
- `POST /messages/{id}/reminder` - Set reminder
- `GET /chat/{id}/search` - Search messages

---

### Step 12: Adjust Stock

**12.1 Database Schema**

- Migration: `create_stock_table`
    - Fields: `vessel_id`, `company_id`, `total_quantity`, `sold_quantity`, `remaining_quantity`
- Migration: `create_stock_transactions_table`
    - Fields: `vessel_id`, `company_id`, `party_company_id`, `transaction_type` (purchase/sale), `quantity`, `rate_per_mt`, `total_amount`, `date`, `created_by`

**12.2 Models**

- `Stock` model with relationships:
    - `vessel()`, `company()`
- `StockTransaction` model

**12.3 Repositories**

- `StockRepository` - `getByVessel()`, `updateStock()`, `recordTransaction()`, `getSummary()`

**12.4 Actions**

- `AdjustStockAction` - Adjust stock (Traders & GPGO)
    - Validate user role
    - Update stock quantities
    - Record transaction
    - Auto-update from deals if needed

**12.5 Form Requests**

- `AdjustStockRequest` - Validate: vessel_id, quantity, transaction_type

**12.6 Events**

- `StockAdjusted` - When stock adjusted

**12.7 Controllers**

- `StockController@index` - Stock list (vessel-wise)
- `StockController@adjust` - Adjust stock
- `StockController@show` - Vessel detail (Purchase/Sale view)

**12.8 Frontend Pages**

- `Pages/Stock/Index.tsx` - Stock tab:
    - Vessel list with progress bars
    - Add New Vessel button
    - Stock overview
- `Pages/Stock/VesselDetail.tsx` - Vessel detail:
    - Toggle Purchase/Sale view
    - Party list with quantities
    - Adjust stock form
- Components:
    - `VesselCard.tsx` - Vessel card
    - `StockChart.tsx` - Visual progress bars
    - `AdjustStockForm.tsx` - Stock adjustment form

**12.9 Routes**

- `GET /stock` - Stock list
- `POST /stock/adjust` - Adjust stock
- `GET /stock/vessels/{id}` - Vessel detail

---

### Step 13: Adjust Lifting

**13.1 Database Schema**

- Migration: `create_liftings_table`
    - Fields: `vessel_id`, `company_id`, `buyer_company_id`, `quantity_lifted`, `date`, `remarks`, `created_by`

**13.2 Models**

- `Lifting` model with relationships:
    - `vessel()`, `company()`, `buyerCompany()`

**13.3 Repositories**

- `LiftingRepository` - `create()`, `getByVessel()`, `getSummary()`

**13.4 Actions**

- `AdjustLiftingAction` - Adjust lifting (Sellers only)
    - Validate seller role
    - Record lifting
    - Update vessel lifting totals

**13.5 Form Requests**

- `AdjustLiftingRequest` - Validate: vessel_id, buyer_company_id, quantity_lifted, date, remarks

**13.6 Controllers**

- `LiftingController@adjust` - Adjust lifting
- `LiftingController@index` - Lifting list

**13.7 Frontend Pages**

- `Pages/Stock/Index.tsx` - Lifting tab:
    - Lifting overview
    - Visual indicators (Lifted vs Left)
    - Adjust lifting form
- Components:
    - `LiftingChart.tsx` - Visual lifting progress
    - `AdjustLiftingForm.tsx` - Lifting adjustment form

**13.8 Routes**

- `GET /stock/lifting` - Lifting list
- `POST /stock/lifting/adjust` - Adjust lifting

---

### Step 14: Set Confirmation Status

**14.1 Actions**

- `SetConfirmationStatusAction` - Set confirmation status (Traders only)
    - Validate trader role
    - Update confirmation_status (confirmed/pending/hold)
    - Lock/unlock operations based on status

**14.2 Form Requests**

- `SetConfirmationStatusRequest` - Validate: deal_id, confirmation_status

**14.3 Events**

- `ConfirmationStatusChanged` - When status changed

**14.4 Controllers**

- `DealController@updateConfirmationStatus` - Update confirmation status

**14.5 Frontend Pages**

- `Pages/Deals/Show.tsx` - Add Confirmation Status section (Traders only):
    - Status selector (Confirmed/Pending/Hold)
    - Color-coded indicators
- Components:
    - `ConfirmationStatusSelector.tsx` - Status selector

**14.6 Routes**

- `PUT /deals/{id}/confirmation-status` - Update confirmation status

---

### Step 15: View Analytics

**15.1 Repositories**

- `AnalyticsRepository` - `getLoadingOverview()`, `getStockOverview()`, `getDealStats()`, `getPaymentSummary()`

**15.2 Actions**

- `GetAnalyticsAction` - Get analytics data
    - Loading overview (last 5 days)
    - Stock overview
    - Deal statistics
    - Payment summary

**15.3 Resources**

- `AnalyticsResource` - Transform analytics data

**15.4 Controllers**

- `DashboardController@analytics` - Get analytics

**15.5 Frontend Pages**

- `Pages/Dashboard/Analytics.tsx` - Analytics tab:
    - Loading Overview Chart (line/bar)
    - Stock Overview
    - Key Metrics cards
    - Date range filters
- Components:
    - `LoadingChart.tsx` - Chart component
    - `MetricsCard.tsx` - Metric display card
    - `StockOverview.tsx` - Stock overview display

**15.6 Routes**

- `GET /dashboard/analytics` - Get analytics

---

### Step 16: Team Management

**16.1 Actions**

- `RequestOwnershipTransferAction` - Request ownership transfer
- `ApproveOwnershipTransferAction` - Approve/reject transfer
- `UpdateMemberRoleAction` - Update member role/designation
- `RemoveMemberAction` - Remove team member

**16.2 Form Requests**

- `RequestOwnershipTransferRequest` - Validate: company_id, new_owner_id
- `UpdateMemberRoleRequest` - Validate: member_id, role, designation

**16.3 Events**

- `OwnershipTransferRequested` - When transfer requested
- `OwnershipTransferred` - When transfer completed
- `MemberRoleUpdated` - When role updated

**16.4 Controllers**

- `TeamController@index` - Team members list
- `TeamController@requestOwnershipTransfer` - Request transfer
- `TeamController@approveOwnershipTransfer` - Approve transfer
- `TeamController@updateMember` - Update member
- `TeamController@removeMember` - Remove member

**16.5 Frontend Pages**

- `Pages/Team/Index.tsx` - Team management:
    - Member list
    - Add member button
    - Ownership transfer section
    - Role management
- Components:
    - `MemberCard.tsx` - Member display
    - `OwnershipTransferForm.tsx` - Transfer form
    - `RoleSelector.tsx` - Role selection

**16.6 Routes**

- `GET /team` - Team members
- `POST /team/ownership-transfer` - Request transfer
- `PUT /team/ownership-transfer/{id}/approve` - Approve transfer
- `PUT /team/members/{id}` - Update member
- `DELETE /team/members/{id}` - Remove member

---

## Implementation Guidelines

### Code Quality Standards

1. **Controllers**: Keep thin, delegate to Actions
2. **Actions**: Contain business logic, use Repositories for data access
3. **Repositories**: Handle all database queries, return Models/Collections
4. **Form Requests**: All validation logic
5. **Resources**: All data transformation
6. **Events**: Domain events for decoupled operations
7. **Listeners**: Handle side effects (notifications, emails, etc.)
8. **DB Transactions**: Use for multi-step operations
9. **Error Handling**: Custom exceptions, proper error responses
10. **Naming**: PSR-12 compliant, descriptive names

### Testing Strategy

- Unit tests for Actions and Repositories
- Feature tests for Controllers
- Integration tests for complex workflows
- Frontend component tests for React components

### Security

- Policy-based authorization for all resources
- Middleware for role checks
- CSRF protection on all forms
- File upload validation and virus scanning
- Rate limiting on API endpoints

---

## Dependencies to Install

```bash
# Backend
composer require laravel/sanctum
composer require intervention/image
composer require maatwebsite/excel  # For broadcast Excel upload

# Frontend
npm install @tanstack/react-query
npm install recharts  # For analytics charts
npm install react-dropzone  # For file uploads
npm install date-fns  # For date handling
```

---

## Next Steps After MVP

1. Real-time features (Laravel Reverb)
2. WhatsApp integration
3. Push notifications
4. Advanced analytics
5. Mobile app API endpoints
6. Performance optimization
7. PWA features
