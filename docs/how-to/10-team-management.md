# Team management

## Overview

**Team** (`/team`) is where **company admins** manage **members** (approve/reject requests, roles, removal) and handle **ownership transfer** requests. Routes use **UUIDs** for members and transfers.

## Access

- Navigate to **`/team`** (`team.index`).  
  There may be no sidebar link by default — bookmark or add a nav item in your fork.

## Tabs

### Members

- Lists **approved** members with role (**admin** / **employee**), designation, contact info.
- **Admins** can open the **⋮** menu on another user:
  - **Update role** — `PUT /team/members/{member-uuid}` (`team.members.update`).
  - **Remove member** — `DELETE /team/members/{member-uuid}` (`team.members.remove`). You cannot remove yourself via this flow in the UI.

### Pending

- If you are an **admin**, pending join requests appear with **Approve** / **Reject**:
  - `POST /team/members/{member-uuid}/approve` with body `approve: true|false`.

### Ownership transfers

- **Request transfer** — Search a user in your company (`GET /api/companies/{company-uuid}/users/search`) and submit `POST /team/ownership-transfer` with **`to_user_uuid`** (see `RequestOwnershipTransferRequest`).
- **Pending transfers** (admin): **Approve** or **Reject** via `POST /team/ownership-transfer/{ownership-transfer-uuid}/approve` with `approve: true|false`.

## Permissions

- **`isAdmin`** (or equivalent) gates pending approvals and transfer actions. Non-admins may see read-only or empty sections.

## Tips

- User search for transfers is **scoped to your company** via the company **UUID** in the URL.
- After changes, the page may reload with flash success messages from the controller.

## Related

- [Authentication & registration](02-authentication-registration.md) (how users join companies)
- [UUIDs & backfill](12-uuids-and-backfill.md)
