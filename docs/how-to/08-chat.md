# Chat

## Overview

Chat supports **direct (personal)**, **group**, and **broadcast** conversations. You can use:

- The **Messages widget** (floating panel on layouts that include `ChatWidget`) for quick access without leaving the page.
- The **full Chat** area at `/chat` for a larger list and rooms at `/chat/{chat-uuid}`.

URLs use **chat UUIDs**, not numeric ids.

## Messages widget

1. Look for **Messages** (or similar) in the corner of the app.
2. **Open full chat** — Link to the full chat index when available.
3. **New** — Opens **New chat** dialog:
   - Tabs: **Personal**, **Group**, **Broadcast** (per implementation).
   - Search people (`/api/users/search`).
   - Select participants and **Start chat**. When wired to `onChatCreated`, the new thread opens **in the widget** without a full-page redirect.
4. Pick an existing conversation from the list to load messages (often via JSON endpoints such as `chat.messages.json`).

### Widget data

The widget may fetch **`/chat/widget/data`** (`chat.widget.data`) to load chats and pinned messages for the current user.

## Full chat index (`/chat`)

1. Go to **`/chat`** (`chat.index`).
2. See conversations grouped or filtered (Direct / Group / Broadcast).
3. Start a new chat via **New** (same dialog pattern as the widget).
4. Click a conversation → **`/chat/{chat-uuid}`** (`chat.show`).

## Chat room (`/chat/{chat}`)

Inside a room you typically have:

- **Header** — Chat name, type badge, participant count for group/broadcast.
- **Search messages** — Client calls `GET /chat/{chat}/search?q=...` (`chat.search`) with debounced query; results show snippets.
- **Pinned messages** — Shown at the top when present.
- **Message list** — Each message has a **UUID**; your messages align with `auth.user.uuid`.
- **Message input** — Send text (and attachments if enabled) via `POST /chat/{chat}/messages` (`chat.messages.store`).

### Message actions (if exposed in UI)

- **Pin** — `POST /chat/messages/{message}/pin` (`chat.messages.pin`).
- **Reminder** — `POST /chat/messages/{message}/reminder` (`chat.messages.reminder`).

## Starting a chat from the API

`POST /chat` (`chat.store`) creates a chat; payload shape is defined in `ChatController` / `CreateChatAction` (participants often referenced by **user UUIDs**).

## Tips

- Prefer the **widget** for multitasking; use **full chat** for long threads or search.
- If a link uses `/chat/{uuid}`, share that URL — it does not expose internal integer ids.

## Related

- [UUIDs & backfill](12-uuids-and-backfill.md)
