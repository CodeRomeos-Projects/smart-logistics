import { useState, FormEventHandler } from 'react';
import { Send, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { router, usePage, Link } from '@inertiajs/react';
import type { NetworkPostInteraction } from '@/types/network';
import type { SharedData } from '@/types';
import { getUserInitials, formatRelativeDate, storageUrl } from '@/lib/social-utils';

type Props = {
    postUuid: string;
    comments: NetworkPostInteraction[];
};

export default function CommentSection({ postUuid, comments }: Props) {
    const { auth } = usePage<SharedData>().props;
    const [comment, setComment] = useState('');
    const [processing, setProcessing] = useState(false);

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (!comment.trim()) return;

        setProcessing(true);
        router.post(
            route('network.posts.comment', postUuid),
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

    return (
        <div className="space-y-4 pt-2 animate-in fade-in zoom-in-95 duration-200">
            {/* Comment Input */}
            <form onSubmit={handleSubmit} className="flex gap-3">
                <Avatar className="h-8 w-8 border border-border/50">
                    <AvatarImage src={storageUrl(auth.user.avatar_path as string)} />
                    <AvatarFallback className="text-xs">{getUserInitials(auth.user.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 flex items-center border border-border rounded-full hover:bg-muted/30 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all bg-card pr-1 overflow-hidden">
                    <Input
                        placeholder="Add a comment..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        disabled={processing}
                        className="border-0 shadow-none focus-visible:ring-0 bg-transparent h-10 w-full rounded-full"
                    />
                    <Button 
                        type="submit" 
                        size="sm" 
                        disabled={processing || !comment.trim()} 
                        className="rounded-full h-8 w-8 p-0 shrink-0 ml-1 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                        variant="ghost"
                    >
                        {processing ? (
                            <LoaderCircle className="h-4 w-4 animate-spin" />
                        ) : (
                            <Send className="h-4 w-4 -ml-0.5" />
                        )}
                    </Button>
                </div>
            </form>

            {/* Comments List */}
            <div className="space-y-4 mt-4">
                {comments.length === 0 ? (
                    <div className="text-muted-foreground text-xs text-center py-2">
                        No comments yet. Be the first to comment.
                    </div>
                ) : (
                    comments.map((c) => (
                        <div key={c.id} className="flex gap-2.5 group">
                            <Link href={route('profile.show', c.user.uuid)}>
                                <Avatar className="h-8 w-8 border border-border/50 mt-1 cursor-pointer">
                                    <AvatarImage src={storageUrl(c.user.avatar_path)} />
                                    <AvatarFallback className="text-xs">{getUserInitials(c.user.name)}</AvatarFallback>
                                </Avatar>
                            </Link>
                            <div className="flex flex-col flex-1">
                                <div className="bg-muted/60 rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-sm leading-relaxed">
                                    <div className="flex items-center justify-between gap-4 mb-0.5">
                                        <Link href={route('profile.show', c.user.uuid)} className="font-semibold hover:underline hover:text-primary transition-colors text-[13px]">
                                            {c.user.name}
                                        </Link>
                                    </div>
                                    <p className="text-foreground whitespace-pre-wrap">{c.comment_text}</p>
                                </div>
                                <div className="flex gap-4 mt-1 ml-2 text-[11px] text-muted-foreground font-medium">
                                    <button className="hover:text-foreground transition-colors">Like</button>
                                    <button className="hover:text-foreground transition-colors">Reply</button>
                                    <span>{formatRelativeDate(c.created_at)}</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
