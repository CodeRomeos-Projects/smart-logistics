import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import PostForm from '@/components/network/post-form';
import PostCard from '@/components/network/post-card';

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
    posts: {
        data: NetworkPost[];
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Network',
        href: '/network',
    },
];

export default function NetworkIndex({ posts }: Props) {
    const postsList = posts.data;
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Network" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-2xl space-y-6">
                    {/* Post Creation Form */}
                    <PostForm />

                    {/* Posts Feed */}
                    <div className="space-y-4">
                        {postsList.length === 0 ? (
                            <div className="border-sidebar-border/70 dark:border-sidebar-border rounded-xl border p-8 text-center">
                                <p className="text-muted-foreground">No posts yet. Be the first to share something!</p>
                            </div>
                        ) : (
                            postsList.map((post) => <PostCard key={post.id} post={post} />)
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

