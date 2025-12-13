import { Head, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import ChatListItem from '@/components/chat/chat-list-item';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Plus, MessageSquare } from 'lucide-react';

type Chat = {
    id: number;
    chat_type: 'personal' | 'group' | 'broadcast';
    name: string | null;
    participants: Array<{
        user: {
            id: number;
            name: string;
        };
        company: {
            id: number;
            name: string;
        };
    }>;
    last_message: {
        content: string;
        created_at: string;
        user: {
            id: number;
            name: string;
        };
    } | null;
    created_at: string;
};

type Props = {
    chats: Chat[];
    activeTab: 'personal' | 'group' | 'broadcast';
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Chat',
        href: '/chat',
    },
];

export default function ChatIndex({ chats, activeTab }: Props) {
    const { auth } = usePage<SharedData>().props;

    const handleTabChange = (value: string) => {
        router.get(route('chat.index'), { type: value }, { preserveState: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Chat" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-4xl space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">Chat</h1>
                            <p className="text-muted-foreground">Communicate with your network</p>
                        </div>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            New Chat
                        </Button>
                    </div>

                    {/* Tabs */}
                    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
                        <TabsList>
                            <TabsTrigger value="personal">Personal</TabsTrigger>
                            <TabsTrigger value="group">Group</TabsTrigger>
                            <TabsTrigger value="broadcast">Broadcast</TabsTrigger>
                        </TabsList>

                        <TabsContent value="personal" className="space-y-4">
                            {chats.length === 0 ? (
                                <div className="border-sidebar-border/70 dark:border-sidebar-border rounded-xl border p-8 text-center">
                                    <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                    <p className="text-muted-foreground">No personal chats yet.</p>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        Start a conversation with someone in your network.
                                    </p>
                                </div>
                            ) : (
                                chats.map((chat) => (
                                    <ChatListItem key={chat.id} chat={chat} currentUserId={auth.user.id} />
                                ))
                            )}
                        </TabsContent>

                        <TabsContent value="group" className="space-y-4">
                            {chats.length === 0 ? (
                                <div className="border-sidebar-border/70 dark:border-sidebar-border rounded-xl border p-8 text-center">
                                    <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                    <p className="text-muted-foreground">No group chats yet.</p>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        Create a group chat to communicate with multiple people.
                                    </p>
                                </div>
                            ) : (
                                chats.map((chat) => (
                                    <ChatListItem key={chat.id} chat={chat} currentUserId={auth.user.id} />
                                ))
                            )}
                        </TabsContent>

                        <TabsContent value="broadcast" className="space-y-4">
                            {chats.length === 0 ? (
                                <div className="border-sidebar-border/70 dark:border-sidebar-border rounded-xl border p-8 text-center">
                                    <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                    <p className="text-muted-foreground">No broadcast chats yet.</p>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        Create a broadcast to send messages to multiple recipients.
                                    </p>
                                </div>
                            ) : (
                                chats.map((chat) => (
                                    <ChatListItem key={chat.id} chat={chat} currentUserId={auth.user.id} />
                                ))
                            )}
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </AppLayout>
    );
}

