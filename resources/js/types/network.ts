// Shared types for network/social features

export type PostUser = {
    id: number;
    name: string;
    avatar_path?: string;
    headline?: string;
};

export type PostCompany = {
    id: number;
    name: string;
};

export type NetworkPostInteraction = {
    id: number;
    interaction_type: 'like' | 'comment' | 'share';
    comment_text?: string;
    user: PostUser;
    created_at: string;
};

export type NetworkPost = {
    id: number;
    content: string;
    image_paths: string[] | null;
    likes_count: number;
    comments_count: number;
    shares_count: number;
    user: PostUser;
    company: PostCompany;
    created_at: string;
    interactions?: NetworkPostInteraction[];
};

export type NetworkPostsResponse = {
    data: NetworkPost[];
};
