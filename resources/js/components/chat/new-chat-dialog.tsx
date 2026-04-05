import { useState, useRef, useEffect } from 'react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, X } from 'lucide-react';
import { getCsrfToken } from '@/lib/csrf';
import { cn } from '@/lib/utils';

export type UserSearchResult = {
    uuid: string;
    name: string;
};

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    defaultType?: 'personal' | 'group' | 'broadcast';
    /** When set, created chat is passed here and no full-page navigation occurs (e.g. chat widget). */
    onChatCreated?: (chat: { uuid: string }) => void;
};

export default function NewChatDialog({ open, onOpenChange, defaultType = 'personal', onChatCreated }: Props) {
    const [chatType, setChatType] = useState<'personal' | 'group' | 'broadcast'>(defaultType);
    const [name, setName] = useState('');
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<UserSearchResult[]>([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selected, setSelected] = useState<UserSearchResult[]>([]);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (open) {
            setChatType(defaultType);
            setName('');
            setQuery('');
            setResults([]);
            setSelected([]);
            setError(null);
        }
    }, [open, defaultType]);

    useEffect(() => {
        if (query.length < 2) {
            setResults([]);
            return;
        }
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }
        debounceRef.current = setTimeout(async () => {
            setLoading(true);
            try {
                const { data: payload } = await axios.get(route('users.search'), {
                    params: { q: query },
                    headers: { Accept: 'application/json' },
                });
                const raw = payload as { data?: UserSearchResult[] | { data?: UserSearchResult[] } };
                const list = Array.isArray(raw.data)
                    ? raw.data
                    : raw.data && typeof raw.data === 'object' && 'data' in raw.data
                      ? (raw.data as { data: UserSearchResult[] }).data
                      : [];
                setResults(list);
            } catch {
                setResults([]);
            } finally {
                setLoading(false);
            }
        }, 300);
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, [query]);

    const toggleUser = (user: UserSearchResult) => {
        if (chatType === 'personal') {
            setSelected([user]);
            return;
        }
        const exists = selected.some((u) => u.uuid === user.uuid);
        if (exists) {
            setSelected(selected.filter((u) => u.uuid !== user.uuid));
        } else {
            setSelected([...selected, user]);
        }
    };

    const handleCreate = async () => {
        setError(null);
        const participants = selected.map((u) => u.uuid);
        if (participants.length < 1) {
            setError('Select at least one person.');
            return;
        }
        if (chatType === 'group' && !name.trim()) {
            setError('Enter a group name.');
            return;
        }

        setSubmitting(true);
        try {
            const { data } = await axios.post<{ chat: { uuid: string } }>(
                route('chat.store'),
                {
                    chat_type: chatType,
                    name: chatType === 'group' ? name.trim() : null,
                    participants,
                },
                {
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': getCsrfToken(),
                    },
                }
            );
            onOpenChange(false);
            if (onChatCreated) {
                onChatCreated({ uuid: data.chat.uuid });
            } else {
                router.visit(route('chat.show', data.chat.uuid));
            }
        } catch (e: unknown) {
            const err = e as { response?: { data?: { message?: string } } };
            setError(err.response?.data?.message || 'Could not create chat.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>New chat</DialogTitle>
                    <DialogDescription>
                        {chatType === 'personal' && 'Pick one person to message.'}
                        {chatType === 'group' && 'Name the group and add members.'}
                        {chatType === 'broadcast' && 'Add recipients for your broadcast list.'}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-2">
                    <div className="flex gap-2">
                        {(['personal', 'group', 'broadcast'] as const).map((t) => (
                            <Button
                                key={t}
                                type="button"
                                variant={chatType === t ? 'default' : 'outline'}
                                size="sm"
                                className="capitalize"
                                onClick={() => {
                                    setChatType(t);
                                    setSelected([]);
                                }}
                            >
                                {t}
                            </Button>
                        ))}
                    </div>

                    {chatType === 'group' && (
                        <div className="space-y-2">
                            <Label htmlFor="group-name">Group name</Label>
                            <Input
                                id="group-name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Punjab dispatch"
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label>Search people</Label>
                        <Input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Type at least 2 characters..."
                            autoComplete="off"
                        />
                        {loading && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Searching…
                            </div>
                        )}
                        {results.length > 0 && (
                            <ul className="max-h-40 overflow-auto rounded-md border bg-popover text-popover-foreground shadow-sm">
                                {results.map((u) => (
                                    <li key={u.uuid}>
                                        <button
                                            type="button"
                                            className={cn(
                                                'flex w-full items-center px-3 py-2 text-left text-sm hover:bg-accent',
                                                selected.some((s) => s.uuid === u.uuid) && 'bg-accent'
                                            )}
                                            onClick={() => toggleUser(u)}
                                        >
                                            {u.name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {selected.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {selected.map((u) => (
                                <span
                                    key={u.uuid}
                                    className="inline-flex items-center gap-1 rounded-full border bg-muted px-2 py-0.5 text-sm"
                                >
                                    {u.name}
                                    {chatType !== 'personal' && (
                                        <button
                                            type="button"
                                            className="rounded-full p-0.5 hover:bg-background"
                                            onClick={() => setSelected(selected.filter((x) => x.uuid !== u.uuid))}
                                            aria-label="Remove"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    )}
                                </span>
                            ))}
                        </div>
                    )}

                    {error && <p className="text-sm text-destructive">{error}</p>}
                </div>

                <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button type="button" onClick={() => void handleCreate()} disabled={submitting}>
                        {submitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Creating…
                            </>
                        ) : (
                            'Start chat'
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
