import { Head, router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import ChatListItem from '@/components/chat/chat-list-item';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Plus, MessageSquare } from 'lucide-react';
import NewChatDialog from '@/components/chat/new-chat-dialog';
import PageHeader from '@/components/layout/page-header';
import EmptyState from '@/components/layout/empty-state';
import { useState } from 'react';

type Chat = {
    uuid: string;
    chat_type: 'personal' | 'group' | 'broadcast';
    name: string | null;
    participants: Array<{
        user: {
            uuid: string;
            name: string;
        };
        company: {
            uuid: string;
            name: string;
        };
    }>;
    last_message: {
        content: string;
        created_at: string;
        user: {
            uuid: string;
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
    const [newChatOpen, setNewChatOpen] = useState(false);

    const handleTabChange = (value: string) => {
        router.get(route('chat.index'), { type: value }, { preserveState: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Chat" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-4xl space-y-6">
                    <PageHeader
                        title="Chat"
                        description="Message your network — personal, group, or broadcast lists."
                        actions={
                            <Button type="button" onClick={() => setNewChatOpen(true)}>
                                <Plus className="mr-2 h-4 w-4" />
                                New chat
                            </Button>
                        }
                    />

                    <NewChatDialog
                        open={newChatOpen}
                        onOpenChange={setNewChatOpen}
                        defaultType={activeTab}
                    />

                    {/* Tabs */}
                    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
                        <TabsList>
                            <TabsTrigger value="personal">Personal</TabsTrigger>
                            <TabsTrigger value="group">Group</TabsTrigger>
                            <TabsTrigger value="broadcast">Broadcast</TabsTrigger>
                        </TabsList>

                        <TabsContent value="personal" className="space-y-4">
                            {chats.length === 0 ? (
                                <EmptyState
                                    icon={MessageSquare}
                                    title="No personal chats yet"
                                    description="Start a conversation with someone in your network."
                                />
                            ) : (
                                chats.map((chat) => (
                                    <ChatListItem key={chat.uuid} chat={chat} currentUserUuid={auth.user.uuid} />
                                ))
                            )}
                        </TabsContent>

                        <TabsContent value="group" className="space-y-4">
                            {chats.length === 0 ? (
                                <EmptyState
                                    icon={MessageSquare}
                                    title="No group chats yet"
                                    description="Create a group to coordinate with multiple people."
                                />
                            ) : (
                                chats.map((chat) => (
                                    <ChatListItem key={chat.uuid} chat={chat} currentUserUuid={auth.user.uuid} />
                                ))
                            )}
                        </TabsContent>

                        <TabsContent value="broadcast" className="space-y-4">
                            {chats.length === 0 ? (
                                <EmptyState
                                    icon={MessageSquare}
                                    title="No broadcasts yet"
                                    description="Send one-way updates to a list of recipients."
                                />
                            ) : (
                                chats.map((chat) => (
                                    <ChatListItem key={chat.uuid} chat={chat} currentUserUuid={auth.user.uuid} />
                                ))
                            )}
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </AppLayout>
    );
}

