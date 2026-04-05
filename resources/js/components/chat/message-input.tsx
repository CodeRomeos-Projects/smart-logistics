import { router } from '@inertiajs/react';
import { FormEventHandler, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Paperclip, Send, X } from 'lucide-react';
import { getCsrfToken } from '@/lib/csrf';

type Props = {
    chatUuid: string;
    onMessageSent?: () => void;
};

export default function MessageInput({ chatUuid, onMessageSent }: Props) {
    const [content, setContent] = useState('');
    const [media, setMedia] = useState<File | null>(null);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [mediaPreview, setMediaPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setMedia(file);
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setMediaPreview(reader.result as string);
                };
                reader.readAsDataURL(file);
            } else {
                setMediaPreview(null);
            }
        }
    };

    const removeMedia = () => {
        setMedia(null);
        setMediaPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const submit: FormEventHandler = async (e) => {
        e.preventDefault();
        if (!content.trim() && !media) return;

        setProcessing(true);
        setError(null);

        const formData = new FormData();
        if (content.trim()) {
            formData.append('content', content.trim());
        }
        if (media) {
            formData.append('media', media);
        }
        try {
            const response = await fetch(route('chat.messages.store', chatUuid), {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': getCsrfToken(),
                },
                body: formData,
            });

            if (!response.ok) {
                const body = await response.json().catch(() => ({}));
                setError((body as { message?: string }).message || 'Failed to send message');
                return;
            }

            setContent('');
            setMedia(null);
            setMediaPreview(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
            router.reload({
                only: ['messages', 'pinnedMessages', 'chat'],
            });
            onMessageSent?.();
        } catch {
            setError('Failed to send message');
        } finally {
            setProcessing(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            void submit(e as unknown as React.FormEvent<HTMLFormElement>);
        }
    };

    return (
        <div className="border-t bg-background p-4">
            <form onSubmit={submit} className="space-y-2">
                {error && <p className="text-sm text-destructive">{error}</p>}
                {mediaPreview && (
                    <div className="relative inline-block">
                        <img
                            src={mediaPreview}
                            alt="Preview"
                            className="h-32 w-32 rounded-lg object-cover"
                        />
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute -right-2 -top-2 h-6 w-6"
                            onClick={removeMedia}
                        >
                            <X className="h-3 w-3" />
                        </Button>
                    </div>
                )}

                <div className="flex items-end gap-2">
                    <div className="flex-1">
                        <Textarea
                            ref={textareaRef}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Type a message..."
                            rows={1}
                            className="resize-none"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*,application/pdf"
                            onChange={handleFileChange}
                            className="hidden"
                            id="media-input"
                        />
                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <Paperclip className="h-4 w-4" />
                        </Button>

                        <Button type="submit" disabled={processing || (!content.trim() && !media)}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
