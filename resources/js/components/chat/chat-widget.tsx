import MessageInput from '@/components/chat/message-input';
import MessageItem from '@/components/chat/message-item';
import NewChatDialog from '@/components/chat/new-chat-dialog';
import PinnedMessages from '@/components/chat/pinned-messages';
import { Button } from '@/components/ui/button';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { formatDistanceToNow } from 'date-fns';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

type ChatTab = 'personal' | 'group' | 'broadcast';

type Participant = {
    user: { uuid: string; name: string };
    company: { uuid: string; name: string };
    role: string;
};

type ChatSummary = {
    uuid: string;
    chat_type: ChatTab;
    name: string | null;
    participants: Participant[];
    last_message?: {
        content: string | null;
        created_at: string;
        user: { uuid: string; name: string };
    } | null;
    created_at: string;
};

type MessageRow = {
    uuid: string;
    message_type: 'text' | 'image' | 'document' | 'system';
    content: string | null;
    media_path: string | null;
    media_url: string | null;
    is_pinned: boolean;
    pinned_at: string | null;
    user: { uuid: string; name: string };
    deal: { uuid: string; truck_number: string } | null;
    created_at: string;
};

function unwrapResourceList<T>(raw: unknown): T[] {
    if (Array.isArray(raw)) {
        return raw as T[];
    }
    if (raw && typeof raw === 'object' && 'data' in raw && Array.isArray((raw as { data: T[] }).data)) {
        return (raw as { data: T[] }).data;
    }
    return [];
}

export default function ChatWidget() {
    const { auth } = usePage<SharedData>().props;
    const user = auth?.user;
    const [open, setOpen] = useState(false);
    const [tab, setTab] = useState<ChatTab>('personal');
    const [chats, setChats] = useState<ChatSummary[]>([]);
    const [listLoading, setListLoading] = useState(false);
    const [selectedChatUuid, setSelectedChatUuid] = useState<string | null>(null);
    const [messages, setMessages] = useState<MessageRow[]>([]);
    const [pinnedMessages, setPinnedMessages] = useState<MessageRow[]>([]);
    const [threadLoading, setThreadLoading] = useState(false);
    const [newChatOpen, setNewChatOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const loadChats = useCallback(async () => {
        if (!user) {
            return;
        }
        setListLoading(true);
        try {
            const url = `${route('chat.widget.data')}?type=${encodeURIComponent(tab)}`;
            const res = await fetch(url, {
                credentials: 'same-origin',
                headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
            });
            if (!res.ok) {
                return;
            }
            const json = (await res.json()) as { chats?: unknown };
            setChats(unwrapResourceList<ChatSummary>(json.chats));
        } finally {
            setListLoading(false);
        }
    }, [tab, user]);

    const loadThread = useCallback(async () => {
        if (!user || selectedChatUuid === null) {
            return;
        }
        setThreadLoading(true);
        try {
            const res = await fetch(route('chat.messages.json', selectedChatUuid), {
                credentials: 'same-origin',
                headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
            });
            if (!res.ok) {
                return;
            }
            const json = (await res.json()) as {
                messages?: unknown;
                pinnedMessages?: unknown;
            };
            setMessages(unwrapResourceList<MessageRow>(json.messages));
            setPinnedMessages(unwrapResourceList<MessageRow>(json.pinnedMessages));
        } finally {
            setThreadLoading(false);
        }
    }, [selectedChatUuid, user]);

    useEffect(() => {
        if (!open || !user) {
            return;
        }
        void loadChats();
    }, [open, user, loadChats]);

    useEffect(() => {
        if (!open || !user) {
            return;
        }
        void loadThread();
    }, [open, user, selectedChatUuid, loadThread]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, open, selectedChatUuid]);

    useEffect(() => {
        if (!open || selectedChatUuid === null) {
            if (pollRef.current) {
                clearInterval(pollRef.current);
                pollRef.current = null;
            }
            return;
        }
        pollRef.current = setInterval(() => {
            void loadThread();
        }, 5000);
        return () => {
            if (pollRef.current) {
                clearInterval(pollRef.current);
                pollRef.current = null;
            }
        };
    }, [open, selectedChatUuid, loadThread]);

    if (!user) {
        return null;
    }

    const displayName = (c: ChatSummary) => {
        if (c.name) {
            return c.name;
        }
        if (c.chat_type === 'personal') {
            const other = c.participants.find((p) => p.user.uuid !== user.uuid);
            return other?.user.name ?? 'Chat';
        }
        return 'Chat';
    };

    const handleChatCreated = (chat: { uuid: string }) => {
        setOpen(true);
        setSelectedChatUuid(chat.uuid);
        void loadChats();
    };

    return (
        <>
            <div className="pointer-events-none fixed bottom-0 right-0 z-50 flex flex-col items-end p-4 sm:p-6">
                {open && (
                    <div
                        className="pointer-events-auto mb-3 flex max-h-[min(560px,calc(100vh-7rem))] w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-xl border bg-background shadow-xl"
                        role="dialog"
                        aria-label="Messages"
                    >
                        <div className="flex items-center justify-between border-b px-3 py-2">
                            <span className="text-sm font-semibold">Messages</span>
                            <div className="flex items-center gap-1">
                                <Button type="button" variant="outline" size="sm" className="h-8 text-xs" onClick={() => setNewChatOpen(true)}>
                                    New
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setOpen(false)} aria-label="Close chat">
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="border-b px-2 py-1">
                            <Link
                                href={route('chat.index')}
                                className="text-muted-foreground inline-flex items-center gap-1 text-xs hover:underline"
                            >
                                Open full chat
                                <ExternalLink className="h-3 w-3" />
                            </Link>
                        </div>

                        {selectedChatUuid === null ? (
                            <div className="flex min-h-0 flex-1 flex-col">
                                <div className="bg-muted/50 mx-2 mt-2 flex gap-0.5 rounded-lg p-0.5">
                                    {(['personal', 'group', 'broadcast'] as const).map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => setTab(t)}
                                            className={`flex-1 rounded-md px-2 py-1.5 text-xs font-medium capitalize transition-colors ${
                                                tab === t ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'
                                            }`}
                                        >
                                            {t === 'personal' ? 'Direct' : t}
                                        </button>
                                    ))}
                                </div>
                                <div className="min-h-0 flex-1 overflow-y-auto p-2">
                                    {listLoading && <p className="text-muted-foreground p-2 text-xs">Loading…</p>}
                                    {!listLoading && chats.length === 0 && (
                                        <p className="text-muted-foreground p-3 text-center text-sm">No conversations yet.</p>
                                    )}
                                    <ul className="space-y-1">
                                        {chats.map((c) => (
                                            <li key={c.uuid}>
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedChatUuid(c.uuid)}
                                                    className="hover:bg-accent w-full rounded-lg border bg-card px-3 py-2 text-left text-sm transition-colors"
                                                >
                                                    <div className="font-medium leading-tight">{displayName(c)}</div>
                                                    {c.last_message && (
                                                        <div className="text-muted-foreground mt-0.5 line-clamp-1 text-xs">
                                                            {c.last_message.user.uuid === user.uuid ? 'You: ' : ''}
                                                            {c.last_message.content || 'Media'} ·{' '}
                                                            {formatDistanceToNow(new Date(c.last_message.created_at), { addSuffix: true })}
                                                        </div>
                                                    )}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ) : (
                            <div className="flex min-h-0 flex-1 flex-col">
                                <div className="flex items-center gap-2 border-b px-2 py-1">
                                    <Button type="button" variant="ghost" size="sm" className="h-8 px-2 text-xs" onClick={() => setSelectedChatUuid(null)}>
                                        ← Back
                                    </Button>
                                    <Link
                                        href={route('chat.show', selectedChatUuid)}
                                        className="text-muted-foreground ml-auto inline-flex items-center gap-1 text-xs hover:underline"
                                    >
                                        Full screen
                                        <ExternalLink className="h-3 w-3" />
                                    </Link>
                                </div>
                                <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
                                    {threadLoading && messages.length === 0 && (
                                        <p className="text-muted-foreground text-center text-xs">Loading messages…</p>
                                    )}
                                    <PinnedMessages pinnedMessages={pinnedMessages} />
                                    {messages.map((m) => (
                                        <MessageItem
                                            key={m.uuid}
                                            message={m}
                                            currentUserUuid={user.uuid}
                                            onThreadReload={() => void loadThread()}
                                        />
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>
                                <MessageInput chatUuid={selectedChatUuid} onMessageSent={() => void loadThread()} />
                            </div>
                        )}
                    </div>
                )}

                <Button
                    type="button"
                    size="lg"
                    className="pointer-events-auto h-14 w-14 rounded-full shadow-lg"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    aria-label={open ? 'Close messages panel' : 'Open messages'}
                >
                    <MessageCircle className="h-6 w-6" />
                </Button>
            </div>

            <NewChatDialog open={newChatOpen} onOpenChange={setNewChatOpen} defaultType="personal" onChatCreated={handleChatCreated} />
        </>
    );
}
