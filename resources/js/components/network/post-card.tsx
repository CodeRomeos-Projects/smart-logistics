import { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreVertical } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import CommentSection from '@/components/network/comment-section';
import { router } from '@inertiajs/react';

type NetworkPost = {
    id: number;
    content: string;
    image_paths: string[] | null;
    likes_count: number;
    comments_count: number;
    user: {
        id: number;
        name: string;
    };
    company: {
        id: number;
        name: string;
    };
    created_at: string;
    interactions?: NetworkPostInteraction[];
};

type NetworkPostInteraction = {
    id: number;
    interaction_type: 'like' | 'comment' | 'share';
    comment_text?: string;
    user: {
        id: number;
        name: string;
    };
    created_at: string;
};

type Props = {
    post: NetworkPost;
};

export default function PostCard({ post }: Props) {
    const [showComments, setShowComments] = useState(false);
    const [isLiked, setIsLiked] = useState(
        post.interactions?.some((i) => i.interaction_type === 'like') || false
    );
    const [likesCount, setLikesCount] = useState(post.likes_count);

    const handleLike = () => {
        const newLiked = !isLiked;
        setIsLiked(newLiked);
        setLikesCount((prev) => (newLiked ? prev + 1 : prev - 1));

        router.post(
            route('network.posts.like', post.id),
            {},
            {
                preserveScroll: true,
                onError: () => {
                    // Revert on error
                    setIsLiked(!newLiked);
                    setLikesCount((prev) => (newLiked ? prev - 1 : prev + 1));
                },
            }
        );
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return 'Just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

        return date.toLocaleDateString();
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
        <Card>
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarFallback>{getUserInitials(post.user.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{post.user.name}</p>
                            <p className="text-muted-foreground text-sm">{post.company.name}</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Post Content */}
                <p className="whitespace-pre-wrap">{post.content}</p>

                {/* Post Images */}
                {post.image_paths && post.image_paths.length > 0 && (
                    <div className={`grid gap-2 ${post.image_paths.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                        {post.image_paths.map((imagePath, index) => (
                            <img
                                key={index}
                                src={`/storage/${imagePath}`}
                                alt={`Post image ${index + 1}`}
                                className="w-full rounded-lg object-cover"
                            />
                        ))}
                    </div>
                )}

                {/* Post Meta */}
                <div className="text-muted-foreground text-sm">
                    {formatDate(post.created_at)}
                </div>

                {/* Interactions */}
                <div className="flex items-center gap-4 border-t pt-3">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleLike}
                        className={isLiked ? 'text-red-500 hover:text-red-600' : ''}
                    >
                        <Heart className={`mr-2 h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                        {likesCount}
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowComments(!showComments)}
                    >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        {post.comments_count}
                    </Button>
                    <Button variant="ghost" size="sm">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                    </Button>
                </div>

                {/* Comments Section */}
                {showComments && <CommentSection postId={post.id} />}
            </CardContent>
        </Card>
    );
}

