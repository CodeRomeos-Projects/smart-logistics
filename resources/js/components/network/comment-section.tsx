import { useState, FormEventHandler } from 'react';
import { Send, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { router, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';

type Props = {
    postId: number;
};

type Comment = {
    id: number;
    comment_text: string;
    user: {
        id: number;
        name: string;
    };
    created_at: string;
};

export default function CommentSection({ postId }: Props) {
    const { auth } = usePage<SharedData>().props;
    const [comment, setComment] = useState('');
    const [processing, setProcessing] = useState(false);

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (!comment.trim()) return;

        setProcessing(true);
        router.post(
            route('network.posts.comment', postId),
            { comment: comment.trim() },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setComment('');
                },
                onFinish: () => {
                    setProcessing(false);
                },
            }
        );
    };

    const getUserInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className="space-y-4 border-t pt-4">
            {/* Comment Input */}
            <form onSubmit={handleSubmit} className="flex gap-2">
                <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">
                        {getUserInitials(auth.user.name)}
                    </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <Input
                        placeholder="Write a comment..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        disabled={processing}
                    />
                </div>
                <Button type="submit" size="sm" disabled={processing || !comment.trim()}>
                    {processing ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                    ) : (
                        <Send className="h-4 w-4" />
                    )}
                </Button>
            </form>

            {/* Comments List - Will be loaded via Inertia or API */}
            <div className="text-muted-foreground text-sm">
                Comments will appear here
            </div>
        </div>
    );
}

