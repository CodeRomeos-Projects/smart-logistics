import { useForm } from '@inertiajs/react';
import { FormEventHandler, useRef, useState } from 'react';
import { ImagePlus, LoaderCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import InputError from '@/components/input-error';
import { Card, CardContent } from '@/components/ui/card';

type PostFormData = {
    content: string;
    images: File[] | null;
};

export default function PostForm() {
    const [images, setImages] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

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

        // Create previews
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
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            },
        });
    };

    return (
        <Card>
            <CardContent className="p-6">
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <Textarea
                            placeholder="What's on your mind?"
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            className="min-h-[100px] resize-none"
                            disabled={processing}
                        />
                        <InputError message={errors.content} />
                    </div>

                    {/* Image Previews */}
                    {imagePreviews.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                            {imagePreviews.map((preview, index) => (
                                <div key={index} className="relative aspect-square">
                                    <img
                                        src={preview}
                                        alt={`Preview ${index + 1}`}
                                        className="h-full w-full rounded-lg object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute right-2 top-2 rounded-full bg-black/50 p-1 text-white hover:bg-black/70"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="flex items-center justify-between">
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
                            <label htmlFor="post-images">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    className="cursor-pointer"
                                    disabled={processing || images.length >= 5}
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <ImagePlus className="mr-2 h-4 w-4" />
                                    Add Images ({images.length}/5)
                                </Button>
                            </label>
                            <InputError message={errors.images} />
                        </div>

                        <Button type="submit" disabled={processing || !data.content.trim()}>
                            {processing && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                            Post
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

