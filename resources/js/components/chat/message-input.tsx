import { useForm } from '@inertiajs/react';
import { FormEventHandler, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Paperclip, Send, X } from 'lucide-react';

type Props = {
    chatId: number;
    onMessageSent?: () => void;
};

export default function MessageInput({ chatId, onMessageSent }: Props) {
    const { data, setData, post, processing, reset, errors } = useForm({
        content: '',
        media: null as File | null,
        deal_reference_id: null as number | null,
    });

    const [mediaPreview, setMediaPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('media', file);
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
        setData('media', null);
        setMediaPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        if (!data.content && !data.media) return;

        post(route('chat.messages.store', chatId), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setMediaPreview(null);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
                onMessageSent?.();
            },
        });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submit(e as any);
        }
    };

    return (
        <div className="border-t bg-background p-4">
            <form onSubmit={submit} className="space-y-2">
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
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Type a message..."
                            rows={1}
                            className="resize-none"
                            aria-invalid={errors.content ? 'true' : 'false'}
                        />
                        {errors.content && (
                            <p className="mt-1 text-sm text-destructive">{errors.content}</p>
                        )}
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

                        <Button type="submit" disabled={processing || (!data.content && !data.media)}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}

