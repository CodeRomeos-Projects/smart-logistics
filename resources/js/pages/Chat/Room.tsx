import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Users, MessageSquare, Megaphone, Search } from 'lucide-react';
import MessageItem from '@/components/chat/message-item';
import MessageInput from '@/components/chat/message-input';
import PinnedMessages from '@/components/chat/pinned-messages';
import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { format } from 'date-fns';

type Participant = {
    user: {
        id: number;
        name: string;
    };
    company: {
        id: number;
        name: string;
    };
    role: string;
};

type Chat = {
    id: number;
    chat_type: 'personal' | 'group' | 'broadcast';
    name: string | null;
    participants: Participant[];
};

type Message = {
    id: number;
    message_type: 'text' | 'image' | 'document' | 'system';
    content: string | null;
    media_path: string | null;
    media_url: string | null;
    is_pinned: boolean;
    pinned_at: string | null;
    user: {
        id: number;
        name: string;
    };
    deal: {
        id: number;
        truck_number: string;
    } | null;
    created_at: string;
};

type Props = {
    chat: Chat;
    messages: Message[] | { data: Message[] };
    pinnedMessages: Message[] | { data: Message[] };
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Chat',
        href: '/chat',
    },
    {
        title: 'Chat Room',
        href: '#',
    },
];

const chatTypeIcons = {
    personal: MessageSquare,
    group: Users,
    broadcast: Megaphone,
};

function unwrapMessages<T>(m: T[] | { data: T[] }): T[] {
    return Array.isArray(m) ? m : m.data;
}

export default function ChatRoom({ chat, messages: messagesProp, pinnedMessages: pinnedProp }: Props) {
    const { auth } = usePage<SharedData>().props;
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const messages = unwrapMessages(messagesProp);
    const pinnedMessages = unwrapMessages(pinnedProp);

    const [searchQ, setSearchQ] = useState('');
    const [searchHits, setSearchHits] = useState<Message[]>([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        if (searchTimer.current) {
            clearTimeout(searchTimer.current);
        }
        if (searchQ.trim().length < 2) {
            setSearchHits([]);
            return;
        }
        searchTimer.current = setTimeout(async () => {
            setSearchLoading(true);
            try {
                const url = `${route('chat.search', chat.id)}?q=${encodeURIComponent(searchQ.trim())}`;
                const res = await fetch(url, {
                    headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
                });
                const json = (await res.json()) as {
                    messages?: Message[] | { data: Message[] };
                };
                const raw = json.messages;
                const list = Array.isArray(raw) ? raw : raw?.data ?? [];
                setSearchHits(list);
            } catch {
                setSearchHits([]);
            } finally {
                setSearchLoading(false);
            }
        }, 350);
        return () => {
            if (searchTimer.current) {
                clearTimeout(searchTimer.current);
            }
        };
    }, [searchQ, chat.id]);

    const Icon = chatTypeIcons[chat.chat_type];
    const otherParticipant = chat.chat_type === 'personal'
        ? chat.participants.find(p => p.user.id !== auth.user.id)
        : null;
    const displayName = chat.name || otherParticipant?.user.name || 'Chat';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={displayName} />
            <div className="flex h-full flex-1 flex-col">
                <div className="mx-auto w-full max-w-4xl flex flex-col h-full">
                    {/* Header */}
                    <div className="border-b bg-background p-4">
                        <div className="flex items-center gap-4">
                            <Link href={route('chat.index')}>
                                <Button variant="ghost" size="icon">
                                    <ArrowLeft className="h-4 w-4" />
                                </Button>
                            </Link>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <Icon className="h-5 w-5 text-muted-foreground" />
                                    <h1 className="text-xl font-bold">{displayName}</h1>
                                    <Badge variant="outline">{chat.chat_type}</Badge>
                                </div>
                                {(chat.chat_type === 'group' || chat.chat_type === 'broadcast') && (
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {chat.participants.length} participants
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="relative mt-3">
                            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                className="pl-9"
                                placeholder="Search messages…"
                                value={searchQ}
                                onChange={(e) => setSearchQ(e.target.value)}
                                aria-label="Search messages in this chat"
                            />
                            {searchLoading && (
                                <p className="mt-1 text-xs text-muted-foreground">Searching…</p>
                            )}
                            {searchQ.trim().length >= 2 && searchHits.length > 0 && (
                                <div className="absolute z-10 mt-1 max-h-48 w-full overflow-auto rounded-md border bg-popover p-2 text-popover-foreground shadow-md">
                                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                                        Matches ({searchHits.length})
                                    </p>
                                    <ul className="space-y-2">
                                        {searchHits.map((m) => (
                                            <li key={m.id} className="rounded-md border bg-card p-2 text-sm">
                                                <span className="font-medium">{m.user.name}</span>
                                                <span className="text-muted-foreground">
                                                    {' '}
                                                    · {format(new Date(m.created_at), 'MMM d, HH:mm')}
                                                </span>
                                                <p className="mt-1 line-clamp-2 text-muted-foreground">
                                                    {m.content || '…'}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        <PinnedMessages
                            pinnedMessages={pinnedMessages}
                            currentUserId={auth.user.id}
                        />

                        {messages.length === 0 ? (
                            <div className="flex items-center justify-center h-full">
                                <div className="text-center">
                                    <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                    <p className="text-muted-foreground">No messages yet.</p>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        Start the conversation!
                                    </p>
                                </div>
                            </div>
                        ) : (
                            messages.map((message) => (
                                <MessageItem
                                    key={message.id}
                                    message={message}
                                    currentUserId={auth.user.id}
                                />
                            ))
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Message Input */}
                    <MessageInput chatId={chat.id} />
                </div>
            </div>
        </AppLayout>
    );
}

