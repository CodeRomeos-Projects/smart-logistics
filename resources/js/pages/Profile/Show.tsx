import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import PostCard from '@/components/network/post-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState, useRef } from 'react';
import { Camera, Edit2, Check, X, LoaderCircle, UserPlus, UserMinus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { NetworkPost } from '@/types/network';
import { getUserInitials, storageUrl } from '@/lib/social-utils';

type ProfileUser = {
    id: number;
    name: string;
    avatar_path?: string;
    cover_path?: string;
    headline?: string;
    bio?: string;
    company?: { id: number; name: string };
    followers?: { id: number }[];
    following?: { id: number }[];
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
    const [following, setFollowing] = useState(isFollowing);
    
    const { data, setData, post, processing } = useForm({
        headline: profileUser.headline || '',
        bio: profileUser.bio || '',
        avatar: null as File | null,
        cover: null as File | null,
    });

    const [avatarPreview, setAvatarPreview] = useState(storageUrl(profileUser.avatar_path) || '');
    const [coverPreview, setCoverPreview] = useState(storageUrl(profileUser.cover_path) || '');

    const avatarInputRef = useRef<HTMLInputElement>(null);
    const coverInputRef = useRef<HTMLInputElement>(null);

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('avatar', file);
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('cover', file);
            setCoverPreview(URL.createObjectURL(file));
        }
    };

    const saveProfile = () => {
        post(route('profile.update'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => setIsEditing(false)
        });
    };

    const toggleFollow = () => {
        const prev = following;
        setFollowing(!following);
        router.post(route('users.follow', profileUser.id), {}, {
            preserveScroll: true,
            onError: () => setFollowing(prev)
        });
    };

    return (
        <AppLayout breadcrumbs={[{ title: profileUser.name, href: `/profile/${profileUser.id}` }]}>
            <Head title={`${profileUser.name} | Profile`} />
            <div className="flex h-full flex-1 flex-col items-center gap-6 p-4 md:p-6 lg:p-8">
                <div className="w-full max-w-4xl space-y-6">
                    {/* Profile Header Card */}
                    <Card className="overflow-hidden bg-card border-border/50 shadow-sm transition-all relative">
                        {/* Cover Area */}
                        <div className="h-48 md:h-64 bg-muted relative group">
                            {coverPreview ? (
                                <img src={coverPreview} className="absolute inset-0 w-full h-full object-cover" alt="Cover" />
                            ) : (
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900" />
                            )}
                            
                            {isEditing && (
                                <div className="absolute top-4 right-4 z-10">
                                    <input type="file" ref={coverInputRef} className="hidden" accept="image/*" onChange={handleCoverChange} />
                                    <Button variant="secondary" size="sm" onClick={() => coverInputRef.current?.click()} className="backdrop-blur bg-background/80 hover:bg-background shadow-sm">
                                        <Camera className="w-4 h-4 mr-2" />
                                        Upload Cover
                                    </Button>
                                </div>
                            )}
                        </div>

                        {/* Profile Info Area */}
                        <CardContent className="px-6 pb-6 relative">
                            <div className="flex justify-between items-end -mt-16 sm:-mt-20 mb-4 relative z-10">
                                <div className="relative group">
                                    <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-card shadow-md">
                                        <AvatarImage src={avatarPreview || undefined} />
                                        <AvatarFallback className="text-4xl">{getUserInitials(profileUser.name)}</AvatarFallback>
                                    </Avatar>
                                    {isEditing && (
                                        <button 
                                            onClick={() => avatarInputRef.current?.click()}
                                            className="absolute bottom-2 right-2 p-2 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-colors"
                                        >
                                            <input type="file" ref={avatarInputRef} className="hidden" accept="image/*" onChange={handleAvatarChange} />
                                            <Camera className="w-5 h-5" />
                                        </button>
                                    )}
                                </div>

                                <div className="flex gap-2">
                                    {isOwnProfile ? (
                                        isEditing ? (
                                            <div className="flex gap-2">
                                                <Button variant="outline" onClick={() => setIsEditing(false)}>
                                                    <X className="w-4 h-4" />
                                                </Button>
                                                <Button onClick={saveProfile} disabled={processing}>
                                                    {processing ? <LoaderCircle className="w-4 h-4 mr-2 animate-spin" /> : <Check className="w-4 h-4 mr-2" />}
                                                    Save
                                                </Button>
                                            </div>
                                        ) : (
                                            <Button variant="outline" onClick={() => setIsEditing(true)}>
                                                <Edit2 className="w-4 h-4 mr-2" />
                                                Edit Profile
                                            </Button>
                                        )
                                    ) : (
                                        <Button 
                                            variant={following ? "outline" : "default"} 
                                            onClick={toggleFollow}
                                            className="min-w-[120px]"
                                        >
                                            {following ? <UserMinus className="w-4 h-4 mr-2" /> : <UserPlus className="w-4 h-4 mr-2" />}
                                            {following ? 'Unfollow' : 'Follow'}
                                        </Button>
                                    )}
                                </div>
                            </div>

                            <div className="mt-2 space-y-4">
                                <div>
                                    <h1 className="text-2xl font-bold">{profileUser.name}</h1>
                                    {isEditing ? (
                                        <Input
                                            value={data.headline}
                                            onChange={(e) => setData('headline', e.target.value)}
                                            placeholder="Write a headline (e.g. Coal Trader at Growso)"
                                            className="mt-2 max-w-md text-lg"
                                        />
                                    ) : (
                                        <p className="text-lg text-muted-foreground mt-1">{profileUser.headline || 'No headline provided'}</p>
                                    )}
                                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                        <span>{profileUser.company?.name}</span>
                                        <span>•</span>
                                        <span>{profileUser.followers?.length || 0} followers</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-border/50">
                                    <h2 className="text-lg font-semibold mb-2">About</h2>
                                    {isEditing ? (
                                        <Textarea
                                            value={data.bio}
                                            onChange={(e) => setData('bio', e.target.value)}
                                            placeholder="Tell others about your experience, industry, and interests."
                                            className="min-h-[120px] max-w-3xl"
                                        />
                                    ) : (
                                        <p className="whitespace-pre-wrap text-muted-foreground max-w-3xl leading-relaxed">
                                            {profileUser.bio || 'No bio provided yet.'}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Activity Feed */}
                    <div className="space-y-6 pt-4">
                        <h2 className="text-xl font-semibold px-1">Activity</h2>
                        {posts.data.length === 0 ? (
                            <Card className="p-8 text-center text-muted-foreground">
                                <p>No posts to show yet.</p>
                            </Card>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {posts.data.map((p) => (
                                    <PostCard key={p.id} post={p} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
