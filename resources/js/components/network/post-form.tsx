import { useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useRef, useState } from 'react';
import { ImageIcon, LoaderCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import InputError from '@/components/input-error';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type PostFormData = {
    content: string;
    images: File[] | null;
};

export default function PostForm() {
    const { auth } = usePage().props as any;
    const user = auth.user;
    const [images, setImages] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isFocused, setIsFocused] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm<PostFormData>({
        content: '',
        images: null,
    });

    const getUserInitials = (name: string) => {
        return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    };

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
        <Card className="bg-card/60 backdrop-blur border-border/50 shadow-sm transition-all focus-within:ring-2 focus-within:ring-primary/20">
            <CardContent className="p-4 sm:p-5">
                <form onSubmit={submit} className="space-y-4">
                    <div className="flex gap-4">
                        <Avatar className="w-10 h-10 border border-border/50 hidden sm:block">
                            <AvatarImage src={user.avatar_path ? `/storage/${user.avatar_path}` : undefined} />
                            <AvatarFallback>{getUserInitials(user.name)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 w-full">
                            <Textarea
                                placeholder="Start a post, share your thoughts..."
                                value={data.content}
                                onChange={(e) => setData('content', e.target.value)}
                                onFocus={() => setIsFocused(true)}
                                className={`min-h-[50px] resize-none border-0 shadow-none focus-visible:ring-0 p-2 text-base transition-all duration-300 ${isFocused || data.content ? 'min-h-[120px]' : ''}`}
                                disabled={processing}
                            />
                            <InputError message={errors.content} className="mt-1" />
                        </div>
                    </div>

                    {/* Image Previews */}
                    {imagePreviews.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 ml-14">
                            {imagePreviews.map((preview, index) => (
                                <div key={index} className="relative aspect-auto max-h-48 rounded-lg overflow-hidden border">
                                    <img
                                        src={preview}
                                        alt={`Preview ${index + 1}`}
                                        className="h-full w-full object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black transition-colors"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className={`flex items-center justify-between border-t pt-3 ${(isFocused || data.content || imagePreviews.length > 0) ? 'block' : 'hidden'}`}>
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
                                className="text-muted-foreground hover:text-primary transition-colors hover:bg-primary/10 rounded-full"
                                disabled={processing || images.length >= 5}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <ImageIcon className="mr-2 h-5 w-5 text-blue-500" />
                                Media
                            </Button>
                            <InputError message={errors.images} className="mt-1" />
                        </div>

                        <Button type="submit" disabled={processing || (!data.content.trim() && images.length === 0)} className="rounded-full px-6 transition-all shadow-sm">
                            {processing ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                            Post
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
