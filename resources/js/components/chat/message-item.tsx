import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Pin, Link as LinkIcon, FileText, Bell } from 'lucide-react';
import { format } from 'date-fns';
import { useInitials } from '@/hooks/use-initials';
import { router } from '@inertiajs/react';
import { useState } from 'react';
import { getCsrfToken } from '@/lib/csrf';

type Message = {
    uuid: string;
    message_type: 'text' | 'image' | 'document' | 'system';
    content: string | null;
    media_path: string | null;
    media_url: string | null;
    is_pinned: boolean;
    pinned_at: string | null;
    user: {
        uuid: string;
        name: string;
    };
    deal: {
        uuid: string;
        truck_number: string;
    } | null;
    created_at: string;
};

type Props = {
    message: Message;
    currentUserUuid: string;
    /** When set (e.g. chat widget), used instead of Inertia reload after pin. */
    onThreadReload?: () => void;
};

export default function MessageItem({ message, currentUserUuid, onThreadReload }: Props) {
    const getInitials = useInitials();
    const isOwnMessage = message.user.uuid === currentUserUuid;
    const [pinning, setPinning] = useState(false);
    const [reminderOpen, setReminderOpen] = useState(false);
    const [reminderAt, setReminderAt] = useState('');
    const [reminderLoading, setReminderLoading] = useState(false);

    const reloadThread = () => {
        if (onThreadReload) {
            onThreadReload();
            return;
        }
        router.reload({
            only: ['messages', 'pinnedMessages', 'chat'],
        });
    };

    const handlePin = async () => {
        if (pinning) {
            return;
        }
        setPinning(true);
        try {
            const response = await fetch(route('chat.messages.pin', message.uuid), {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': getCsrfToken(),
                    Accept: 'application/json',
                },
            });
            if (response.ok) {
                reloadThread();
            }
        } catch (error) {
            console.error('Error pinning message:', error);
        } finally {
            setPinning(false);
        }
    };

    const handleReminder = async () => {
        if (!reminderAt) {
            return;
        }
        setReminderLoading(true);
        try {
            const response = await fetch(route('chat.messages.reminder', message.uuid), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': getCsrfToken(),
                    Accept: 'application/json',
                },
                body: JSON.stringify({ reminder_time: new Date(reminderAt).toISOString() }),
            });
            if (response.ok) {
                setReminderOpen(false);
                setReminderAt('');
            }
        } catch (error) {
            console.error('Error setting reminder:', error);
        } finally {
            setReminderLoading(false);
        }
    };

    return (
        <div className={`flex gap-3 ${isOwnMessage ? 'flex-row-reverse' : ''}`}>
            <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback className="rounded-lg bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white text-xs">
                    {getInitials(message.user.name)}
                </AvatarFallback>
            </Avatar>

            <div
                className={`flex-1 space-y-1 ${isOwnMessage ? 'items-end' : 'items-start'} flex flex-col`}
            >
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{message.user.name}</span>
                    <span className="text-xs text-muted-foreground">
                        {format(new Date(message.created_at), 'HH:mm')}
                    </span>
                    {message.is_pinned && (
                        <Badge
                            variant="outline"
                            className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400"
                        >
                            <Pin className="mr-1 h-3 w-3" />
                            Pinned
                        </Badge>
                    )}
                </div>

                <div
                    className={`rounded-lg px-4 py-2 max-w-[min(100%,28rem)] ${
                        isOwnMessage
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-foreground'
                    }`}
                >
                    {message.message_type === 'image' && message.media_url && (
                        <img
                            src={message.media_url}
                            alt="Message image"
                            className="mb-2 h-auto max-w-full rounded"
                        />
                    )}

                    {message.message_type === 'document' && message.media_url && (
                        <div className="mb-2 flex items-center gap-2">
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
                        <div className="mt-2 border-t border-current/20 pt-2">
                            <div className="flex items-center gap-2 text-sm">
                                <LinkIcon className="h-3 w-3" />
                                <span>Deal: {message.deal.truck_number}</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex flex-wrap gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-xs"
                        onClick={() => void handlePin()}
                        disabled={pinning}
                    >
                        <Pin className="mr-1 h-3 w-3" />
                        {message.is_pinned ? 'Unpin' : 'Pin'}
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-xs"
                        onClick={() => setReminderOpen(true)}
                    >
                        <Bell className="mr-1 h-3 w-3" />
                        Remind
                    </Button>
                </div>
            </div>

            <Dialog open={reminderOpen} onOpenChange={setReminderOpen}>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Set reminder</DialogTitle>
                        <DialogDescription>
                            You will be notified at the chosen time (server time).
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2 py-2">
                        <Label htmlFor="reminder-time">Date and time</Label>
                        <Input
                            id="reminder-time"
                            type="datetime-local"
                            value={reminderAt}
                            onChange={(e) => setReminderAt(e.target.value)}
                        />
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setReminderOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            disabled={!reminderAt || reminderLoading}
                            onClick={() => void handleReminder()}
                        >
                            {reminderLoading ? 'Saving…' : 'Save'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
