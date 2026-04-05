import { Link } from '@inertiajs/react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MessageSquare, Users, Megaphone } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { useInitials } from '@/hooks/use-initials';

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
    chat: Chat;
    currentUserId: number;
};

const chatTypeIcons = {
    personal: MessageSquare,
    group: Users,
    broadcast: Megaphone,
};

const chatTypeColors = {
    personal: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
    group: 'bg-purple-500/10 text-purple-700 dark:text-purple-400',
    broadcast: 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
};

export default function ChatListItem({ chat, currentUserId }: Props) {
    const getInitials = useInitials();

    // Get other participant for personal chats
    const otherParticipant = chat.chat_type === 'personal'
        ? chat.participants.find(p => p.user.id !== currentUserId)
        : null;

    const displayName = chat.name || otherParticipant?.user.name || 'Chat';
    const displayCompany = otherParticipant?.company.name || chat.participants[0]?.company.name;
    const Icon = chatTypeIcons[chat.chat_type];

    return (
        <Link href={route('chat.show', chat.id)}>
            <Card className="p-4 transition-colors hover:bg-accent/50">
                <div className="flex items-start gap-3">
                    <Avatar className="h-12 w-12">
                        <AvatarFallback className="rounded-lg bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                            {getInitials(displayName)}
                        </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                            <h3 className="font-semibold truncate">{displayName}</h3>
                            <Badge className={chatTypeColors[chat.chat_type]} variant="outline">
                                <Icon className="mr-1 h-3 w-3" />
                                {chat.chat_type}
                            </Badge>
                        </div>

                        {displayCompany && (
                            <p className="text-sm text-muted-foreground truncate">{displayCompany}</p>
                        )}

                        {chat.last_message && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span className="truncate">
                                    {chat.last_message.user.id === currentUserId ? 'You: ' : ''}
                                    {chat.last_message.content || 'Media'}
                                </span>
                                <span className="text-xs">
                                    {formatDistanceToNow(new Date(chat.last_message.created_at), { addSuffix: true })}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </Card>
        </Link>
    );
}

