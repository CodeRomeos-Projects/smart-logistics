import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import PostForm from '@/components/network/post-form';
import PostCard from '@/components/network/post-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type NetworkPost = {
    id: number;
    content: string;
    image_paths: string[] | null;
    likes_count: number;
    comments_count: number;
    shares_count: number;
    user: {
        id: number;
        name: string;
        avatar_path?: string;
        headline?: string;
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
    posts: {
        data: NetworkPost[];
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Feed',
        href: '/dashboard',
    },
];

export default function DashboardIndex({ posts }: Props) {
    const { auth } = usePage().props as any;
    const user = auth.user;
    const postsList = posts.data;

    const getUserInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Feed" />
            <div className="flex h-full flex-1 justify-center gap-6 p-4 md:p-6 lg:p-8">
                
                {/* Left Column: Mini Profile */}
                <div className="hidden lg:block w-64 flex-shrink-0 space-y-4">
                    <Card className="overflow-hidden bg-card/60 backdrop-blur border-border/50">
                        <div className="h-16 bg-muted relative">
                            {user.cover_path && (
                                <img src={`/storage/${user.cover_path}`} className="absolute inset-0 w-full h-full object-cover" alt="Cover" />
                            )}
                        </div>
                        <CardContent className="p-4 pt-0 text-center relative">
                            <Avatar className="w-16 h-16 border-4 border-background absolute -top-8 left-1/2 -translate-x-1/2">
                                <AvatarImage src={user.avatar_path ? `/storage/${user.avatar_path}` : undefined} />
                                <AvatarFallback>{getUserInitials(user.name)}</AvatarFallback>
                            </Avatar>
                            <div className="mt-10">
                                <h3 className="font-semibold text-lg">{user.name}</h3>
                                <p className="text-xs text-muted-foreground">{user.headline || 'Add a headline'}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Middle Column: Main Feed */}
                <div className="w-full max-w-2xl space-y-6">
                    <PostForm />
                    <div className="space-y-6">
                        {postsList.length === 0 ? (
                            <Card className="p-8 text-center text-muted-foreground">
                                <p>No posts yet. Be the first to share something!</p>
                            </Card>
                        ) : (
                            postsList.map((post) => <PostCard key={post.id} post={post} />)
                        )}
                    </div>
                </div>

                {/* Right Column: Trending / News */}
                <div className="hidden xl:block w-80 flex-shrink-0 space-y-4">
                    <Card className="bg-card/60 backdrop-blur border-border/50">
                        <CardHeader>
                            <CardTitle className="text-sm font-semibold">Industry News</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-1">
                                <p className="text-sm font-medium leading-none">Coal imports hit a new high</p>
                                <p className="text-xs text-muted-foreground">Top news • 10,432 readers</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium leading-none">New shipping regulations</p>
                                <p className="text-xs text-muted-foreground">Logistics • 8,111 readers</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium leading-none">Timber demand surging globally</p>
                                <p className="text-xs text-muted-foreground">Market • 5,821 readers</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </AppLayout>
    );
}
