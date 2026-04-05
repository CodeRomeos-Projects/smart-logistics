import InputError from '@/components/input-error';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { getUserInitials, storageUrl } from '@/lib/social-utils';
import type { SharedData } from '@/types';
import { useForm, usePage } from '@inertiajs/react';
import { ImageIcon, LoaderCircle, Send, X } from 'lucide-react';
import { FormEventHandler, useRef, useState } from 'react';

type PostFormData = {
    content: string;
    images: File[] | null;
};

export default function PostForm() {
    const { auth } = usePage<SharedData>().props;
    const user = auth.user;
    const [images, setImages] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isFocused, setIsFocused] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm<PostFormData>({
        content: '',
        images: null,
    });

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length > 5) {
            alert('Maximum 5 images allowed');
            return;
        }

        setImages(files);
        setData('images', files);

        const previews = files.map((file) => URL.createObjectURL(file));
        setImagePreviews(previews);
    };

    const removeImage = (index: number) => {
        const newImages = images.filter((_, i) => i !== index);
        const newPreviews = imagePreviews.filter((_, i) => i !== index);
        setImages(newImages);
        setImagePreviews(newPreviews);
        setData('images', newImages.length > 0 ? newImages : null);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('network.posts.store'), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setImages([]);
                setImagePreviews([]);
                setIsFocused(false);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            },
        });
    };

    return (
        <Card className="bg-card/60 border-border/50 focus-within:ring-primary/20 shadow-sm backdrop-blur transition-all focus-within:ring-2">
            <CardContent className="p-4 sm:p-5">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <h4 className="text-sm font-medium">Create a post</h4>
                        <p className="text-muted-foreground text-sm">Share your thoughts, ideas, and updates with the community.</p>
                    </div>
                    <div className="flex gap-4">
                        <Avatar className="border-border/50 hidden h-10 w-10 border sm:block">
                            <AvatarImage src={storageUrl(user.avatar_path as string)} />
                            <AvatarFallback>{getUserInitials(user.name)}</AvatarFallback>
                        </Avatar>
                        <div className="w-full flex-1">
                            <Textarea
                                placeholder="Click here to start a post, share your thoughts..."
                                value={data.content}
                                onChange={(e) => setData('content', e.target.value)}
                                onFocus={() => setIsFocused(true)}
                                className={`min-h-[50px] resize-none border-0 p-2 text-base shadow-none transition-all duration-300 focus-visible:ring-0 ${isFocused || data.content ? 'min-h-[120px]' : ''}`}
                                disabled={processing}
                            />
                            <InputError message={errors.content} className="mt-1" />
                        </div>
                    </div>
                    {/* Image Previews */}
                    {imagePreviews.length > 0 && (
                        <div className="ml-14 grid grid-cols-2 gap-2 md:grid-cols-3">
                            {imagePreviews.map((preview, index) => (
                                <div key={index} className="relative aspect-auto max-h-48 overflow-hidden rounded-lg border">
                                    <img src={preview} alt={`Preview ${index + 1}`} className="h-full w-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute top-2 right-2 rounded-full bg-black/60 p-1.5 text-white transition-colors hover:bg-black"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                    <div
                        className={`flex items-center justify-between border-t pt-3 ${isFocused || data.content || imagePreviews.length > 0 ? 'block' : 'hidden'}`}
                    >
                        <div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleImageSelect}
                                className="hidden"
                                id="post-images"
                                disabled={processing}
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full transition-colors"
                                disabled={processing || images.length >= 5}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <ImageIcon className="mr-2 h-5 w-5 text-blue-500" />
                                Media
                            </Button>
                            <InputError message={errors.images} className="mt-1" />
                        </div>

                        <Button
                            type="submit"
                            disabled={processing || (!data.content.trim() && images.length === 0)}
                            className="rounded-full px-6 shadow-sm transition-all"
                        >
                            {processing ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                            Post
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
