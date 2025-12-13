import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pin, X } from 'lucide-react';
import { format } from 'date-fns';
import MessageItem from './message-item';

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
    pinnedMessages: Message[];
    currentUserId: number;
    onUnpin?: () => void;
};

export default function PinnedMessages({ pinnedMessages, currentUserId, onUnpin }: Props) {
    if (pinnedMessages.length === 0) {
        return null;
    }

    return (
        <Card className="mb-4">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Pin className="h-4 w-4" />
                        Pinned Messages ({pinnedMessages.length})
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-2">
                {pinnedMessages.map((message) => (
                    <div
                        key={message.id}
                        className="flex items-start gap-2 rounded-lg border p-2 bg-muted/50"
                    >
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-medium">{message.user.name}</span>
                                <span className="text-xs text-muted-foreground">
                                    {format(new Date(message.created_at), 'MMM dd, HH:mm')}
                                </span>
                            </div>
                            <p className="text-sm truncate">{message.content || 'Media'}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}

