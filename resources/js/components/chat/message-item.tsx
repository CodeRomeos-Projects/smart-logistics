import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Pin, Link as LinkIcon, Image as ImageIcon, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { useInitials } from '@/hooks/use-initials';
import { router } from '@inertiajs/react';
import { useState } from 'react';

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
    message: Message;
    currentUserId: number;
    onPin?: () => void;
};

export default function MessageItem({ message, currentUserId, onPin }: Props) {
    const getInitials = useInitials();
    const isOwnMessage = message.user.id === currentUserId;
    const [pinning, setPinning] = useState(false);

    const handlePin = async () => {
        if (pinning) return;
        setPinning(true);
        try {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
            const response = await fetch(route('chat.messages.pin', message.id), {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': csrfToken,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
            });
            if (response.ok) {
                onPin?.();
            }
        } catch (error) {
            console.error('Error pinning message:', error);
        } finally {
            setPinning(false);
        }
    };

    return (
        <div className={`flex gap-3 ${isOwnMessage ? 'flex-row-reverse' : ''}`}>
            <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback className="rounded-lg bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white text-xs">
                    {getInitials(message.user.name)}
                </AvatarFallback>
            </Avatar>

            <div className={`flex-1 space-y-1 ${isOwnMessage ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{message.user.name}</span>
                    <span className="text-xs text-muted-foreground">
                        {format(new Date(message.created_at), 'HH:mm')}
                    </span>
                    {message.is_pinned && (
                        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400">
                            <Pin className="mr-1 h-3 w-3" />
                            Pinned
                        </Badge>
                    )}
                </div>

                <div
                    className={`rounded-lg px-4 py-2 max-w-[80%] ${
                        isOwnMessage
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                    }`}
                >
                    {message.message_type === 'image' && message.media_url && (
                        <img
                            src={message.media_url}
                            alt="Message image"
                            className="max-w-full h-auto rounded mb-2"
                        />
                    )}

                    {message.message_type === 'document' && message.media_url && (
                        <div className="flex items-center gap-2 mb-2">
                            <FileText className="h-4 w-4" />
                            <a
                                href={message.media_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline"
                            >
                                View Document
                            </a>
                        </div>
                    )}

                    {message.content && <p className="whitespace-pre-wrap break-words">{message.content}</p>}

                    {message.deal && (
                        <div className="mt-2 pt-2 border-t border-current/20">
                            <div className="flex items-center gap-2 text-sm">
                                <LinkIcon className="h-3 w-3" />
                                <span>Deal: {message.deal.truck_number}</span>
                            </div>
                        </div>
                    )}
                </div>

                {!isOwnMessage && !message.is_pinned && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={handlePin}
                        disabled={pinning}
                    >
                        <Pin className="h-3 w-3 mr-1" />
                        Pin
                    </Button>
                )}
            </div>
        </div>
    );
}

