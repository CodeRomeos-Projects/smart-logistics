import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import PostCard from '@/components/network/post-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import { Edit2, Check, X, LoaderCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { NetworkPost } from '@/types/network';
import { storageUrl } from '@/lib/social-utils';
import ProfileCover from '@/components/profile/profile-cover';
import FollowButton from '@/components/profile/follow-button';
import { Separator } from '@/components/ui/separator';

type ProfileUser = {
    uuid: string;
    public_key?: string;
    name: string;
    avatar_path?: string;
    cover_path?: string;
    headline?: string;
    bio?: string;
    company?: { uuid: string; name: string };
    followers?: { uuid: string }[];
    following?: { uuid: string }[];
};

type ProfileProps = {
    profileUser: ProfileUser;
    isOwnProfile: boolean;
    isFollowing: boolean;
    posts: {
        data: NetworkPost[];
    };
};

export default function ProfileShow({ profileUser, isOwnProfile, isFollowing, posts }: ProfileProps) {
    const [isEditing, setIsEditing] = useState(false);
    
    const { data, setData, post, processing } = useForm({
        headline: profileUser.headline || '',
        bio: profileUser.bio || '',
        avatar: null as File | null,
        cover: null as File | null,
    });

    const [avatarPreview, setAvatarPreview] = useState(storageUrl(profileUser.avatar_path) || '');
    const [coverPreview, setCoverPreview] = useState(storageUrl(profileUser.cover_path) || '');

    const handleAvatarChange = (file: File) => {
        setData('avatar', file);
        setAvatarPreview(URL.createObjectURL(file));
    };

    const handleCoverChange = (file: File) => {
        setData('cover', file);
        setCoverPreview(URL.createObjectURL(file));
    };

    const saveProfile = () => {
        post(route('profile.update'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => setIsEditing(false),
        });
    };

    const cancelEditing = () => {
        setIsEditing(false);
        setAvatarPreview(storageUrl(profileUser.avatar_path) || '');
        setCoverPreview(storageUrl(profileUser.cover_path) || '');
        setData({
            headline: profileUser.headline || '',
            bio: profileUser.bio || '',
            avatar: null,
            cover: null,
        });
    };

    return (
        <AppLayout breadcrumbs={[{ title: profileUser.name, href: route('profile.show', profileUser.uuid) }]}>
            <Head title={`${profileUser.name} | Profile`} />
            <div className="flex h-full flex-1 flex-col items-center gap-4 sm:gap-6 p-2 sm:p-4 md:p-6 lg:p-8">
                <div className="w-full max-w-4xl space-y-4 sm:space-y-6">

                    {/* Profile Header Card */}
                    <Card className="overflow-hidden bg-card border-border/50 shadow-sm">
                        <ProfileCover
                            name={profileUser.name}
                            avatarPreview={avatarPreview}
                            coverPreview={coverPreview}
                            isEditing={isEditing}
                            onAvatarChange={handleAvatarChange}
                            onCoverChange={handleCoverChange}
                        />

                        <CardContent className="px-4 sm:px-6 pb-6 pt-3">
                            {/* Action Buttons Row */}
                            <div className="flex justify-end mb-4">
                                {isOwnProfile ? (
                                    isEditing ? (
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" onClick={cancelEditing} className="rounded-full">
                                                <X className="w-4 h-4 mr-1.5" />
                                                Cancel
                                            </Button>
                                            <Button size="sm" onClick={saveProfile} disabled={processing} className="rounded-full px-5">
                                                {processing ? <LoaderCircle className="w-4 h-4 mr-1.5 animate-spin" /> : <Check className="w-4 h-4 mr-1.5" />}
                                                Save Changes
                                            </Button>
                                        </div>
                                    ) : (
                                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="rounded-full">
                                            <Edit2 className="w-4 h-4 mr-1.5" />
                                            Edit Profile
                                        </Button>
                                    )
                                ) : (
                                    <FollowButton userUuid={profileUser.uuid} initialFollowing={isFollowing} />
                                )}
                            </div>

                            {/* Name & Headline */}
                            <div className="space-y-1">
                                <h1 className="text-xl sm:text-2xl font-bold tracking-tight">{profileUser.name}</h1>
                                {isEditing ? (
                                    <Input
                                        value={data.headline}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        placeholder="Write a headline (e.g. Coal Trader at Growso)"
                                        className="mt-2 max-w-lg"
                                    />
                                ) : (
                                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{profileUser.headline || 'No headline provided'}</p>
                                )}
                            </div>

                            {/* Meta Stats */}
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-muted-foreground">
                                {profileUser.company?.name && <span className="font-medium">{profileUser.company.name}</span>}
                                <span className="hidden sm:inline">•</span>
                                <span className="font-medium">{profileUser.followers?.length || 0} followers</span>
                                <span>•</span>
                                <span className="font-medium">{profileUser.following?.length || 0} following</span>
                            </div>

                            <Separator className="my-5" />

                            {/* About Section */}
                            <div>
                                <h2 className="text-base sm:text-lg font-semibold mb-2">About</h2>
                                {isEditing ? (
                                    <Textarea
                                        value={data.bio}
                                        onChange={(e) => setData('bio', e.target.value)}
                                        placeholder="Tell others about your experience, industry, and interests."
                                        className="min-h-[120px] max-w-3xl"
                                    />
                                ) : (
                                    <p className="whitespace-pre-wrap text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
                                        {profileUser.bio || 'No bio provided yet.'}
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Activity Feed */}
                    <div className="space-y-4 sm:space-y-6">
                        <h2 className="text-lg sm:text-xl font-semibold px-1">Activity</h2>
                        {posts.data.length === 0 ? (
                            <Card className="p-6 sm:p-8 text-center text-muted-foreground">
                                <p className="text-sm sm:text-base">No posts to show yet.</p>
                            </Card>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {posts.data.map((p) => (
                                    <PostCard key={p.uuid} post={p} />
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}
