import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Users, MessageSquare, Broadcast } from 'lucide-react';
import MessageItem from '@/components/chat/message-item';
import MessageInput from '@/components/chat/message-input';
import PinnedMessages from '@/components/chat/pinned-messages';
import { useEffect, useRef } from 'react';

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
    messages: Message[];
    pinnedMessages: Message[];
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
    broadcast: Broadcast,
};

export default function ChatRoom({ chat, messages, pinnedMessages }: Props) {
    const { auth } = usePage<SharedData>().props;
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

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
                                {chat.chat_type === 'group' && (
                                    <p className="text-sm text-muted-foreground mt-1">
                                        {chat.participants.length} participants
                                    </p>
                                )}
                            </div>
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

