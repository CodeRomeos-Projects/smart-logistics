import { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import CommentSection from '@/components/network/comment-section';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Link, router } from '@inertiajs/react';
import type { NetworkPost, NetworkPostInteraction } from '@/types/network';
import { getUserInitials, formatRelativeDate, storageUrl } from '@/lib/social-utils';

type Props = {
    post: NetworkPost;
};

export default function PostCard({ post }: Props) {
    const [showComments, setShowComments] = useState(false);
    const [isLiked, setIsLiked] = useState(
        post.interactions?.some((i) => i.interaction_type === 'like') || false
    );
    const [likesCount, setLikesCount] = useState(post.likes_count);
    const [sharesCount, setSharesCount] = useState(post.shares_count || 0);
    const [isShared, setIsShared] = useState(false);

    const comments: NetworkPostInteraction[] = (post.interactions || []).filter(
        (i) => i.interaction_type === 'comment'
    );

    const handleLike = () => {
        const newLiked = !isLiked;
        setIsLiked(newLiked);
        setLikesCount((prev) => (newLiked ? prev + 1 : prev - 1));

        router.post(
            route('network.posts.like', post.uuid),
            {},
            {
                preserveScroll: true,
                onError: () => {
                    setIsLiked(!newLiked);
                    setLikesCount((prev) => (newLiked ? prev - 1 : prev + 1));
                },
            }
        );
    };

    const handleShare = () => {
        if (isShared) return;
        setIsShared(true);
        setSharesCount(prev => prev + 1);

        router.post(
            route('network.posts.share', post.uuid),
            {},
            {
                preserveScroll: true,
                onError: () => {
                    setIsShared(false);
                    setSharesCount(prev => Math.max(0, prev - 1));
                },
            }
        );
    };

    return (
        <Card className="bg-card border-border/50 shadow-sm overflow-hidden transition-all duration-200">
            <CardHeader className="p-4 sm:p-5 flex flex-row items-start space-y-0">
                <Link href={route('profile.show', post.user.uuid)} className="flex items-center gap-3 flex-1 group">
                    <Avatar className="h-12 w-12 border border-border/50 group-hover:opacity-90 transition-opacity">
                        <AvatarImage src={storageUrl(post.user.avatar_path)} />
                        <AvatarFallback>{getUserInitials(post.user.name)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <h4 className="font-semibold text-sm group-hover:text-primary transition-colors hover:underline">
                            {post.user.name}
                        </h4>
                        <span className="text-xs text-muted-foreground truncate max-w-[200px] sm:max-w-xs">{post.user.headline || post.company.name}</span>
                        <div className="flex items-center text-[11px] text-muted-foreground mt-0.5">
                            <span>{formatRelativeDate(post.created_at)}</span>
                            <span className="mx-1">•</span>
                            <span>Public</span>
                        </div>
                    </div>
                </Link>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground -mr-2">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>Save post</DropdownMenuItem>
                        <DropdownMenuItem>Copy link to post</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>
            
            <CardContent className="px-4 sm:px-5 pb-3">
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap mb-4">{post.content}</p>

                {post.image_paths && post.image_paths.length > 0 && (
                    <div className={`mt-3 grid gap-1 rounded-xl overflow-hidden border border-border/50 ${
                        post.image_paths.length === 1 ? 'grid-cols-1' :
                        post.image_paths.length === 2 ? 'grid-cols-2' :
                        'grid-cols-2'
                    }`}>
                        {post.image_paths.map((imagePath, index) => (
                            <div key={index} className="bg-muted overflow-hidden">
                                <img
                                    src={storageUrl(imagePath)}
                                    alt={`Post image ${index + 1}`}
                                    className={`w-full object-cover cursor-pointer hover:opacity-95 transition-opacity ${
                                        post.image_paths!.length === 1 ? 'max-h-[500px]' : 'max-h-[260px]'
                                    }`}
                                />
                            </div>
                        ))}
                    </div>
                )}

                {(likesCount > 0 || post.comments_count > 0 || sharesCount > 0) && (
                    <div className="flex items-center justify-between mt-4 text-[12px] text-muted-foreground pb-2 border-b">
                        <div className="flex items-center gap-1.5">
                            {likesCount > 0 && (
                                <div className="flex items-center">
                                    <div className="bg-primary/10 text-primary p-0.5 rounded-full">
                                        <Heart className="h-3 w-3 fill-current" />
                                    </div>
                                    <span className="ml-1 text-xs hover:text-foreground cursor-pointer hover:underline transition-colors">{likesCount}</span>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-3">
                            {post.comments_count > 0 && <span className="hover:text-foreground cursor-pointer hover:underline transition-colors">{post.comments_count} comments</span>}
                            {sharesCount > 0 && <span className="hover:text-foreground cursor-pointer hover:underline transition-colors">{sharesCount} shares</span>}
                        </div>
                    </div>
                )}
            </CardContent>

            <CardFooter className="px-2 py-1 flex-col sm:px-3">
                <div className="flex items-center justify-between w-full h-12">
                    <Button
                        variant="ghost"
                        onClick={handleLike}
                        className={`flex-1 rounded-md h-10 px-2 sm:px-4 text-muted-foreground hover:bg-muted/50 transition-colors ${
                            isLiked ? 'text-primary' : ''
                        }`}
                    >
                        <Heart className={`mr-2 h-5 w-5 transition-all ${isLiked ? 'fill-current scale-110' : ''}`} />
                        <span className="font-medium text-sm hidden sm:inline">Like</span>
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => setShowComments(!showComments)}
                        className="flex-1 rounded-md h-10 px-2 sm:px-4 text-muted-foreground hover:bg-muted/50 transition-colors"
                    >
                        <MessageCircle className="mr-2 h-5 w-5" />
                        <span className="font-medium text-sm hidden sm:inline">Comment</span>
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={handleShare}
                        className={`flex-1 rounded-md h-10 px-2 sm:px-4 text-muted-foreground hover:bg-muted/50 transition-colors ${
                            isShared ? 'text-green-500' : ''
                        }`}
                    >
                        {isShared ? <Check className="mr-2 h-5 w-5" /> : <Share2 className="mr-2 h-5 w-5" />}
                        <span className="font-medium text-sm hidden sm:inline">{isShared ? 'Shared' : 'Share'}</span>
                    </Button>
                </div>
                {showComments && (
                    <div className="w-full mt-2 mb-2 px-2 border-t pt-4">
                        <CommentSection postUuid={post.uuid} comments={comments} />
                    </div>
                )}
            </CardFooter>
        </Card>
    );
}
