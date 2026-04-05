import { Button } from '@/components/ui/button';
import { router } from '@inertiajs/react';
import { UserPlus, UserMinus, LoaderCircle } from 'lucide-react';
import { useState } from 'react';

type Props = {
    userUuid: string;
    initialFollowing: boolean;
};

export default function FollowButton({ userUuid, initialFollowing }: Props) {
    const [following, setFollowing] = useState(initialFollowing);
    const [processing, setProcessing] = useState(false);

    const toggleFollow = () => {
        const prev = following;
        setFollowing(!following);
        setProcessing(true);
        router.post(route('users.follow', userUuid), {}, {
            preserveScroll: true,
            onError: () => setFollowing(prev),
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <Button 
            variant={following ? "outline" : "default"} 
            onClick={toggleFollow}
            disabled={processing}
            className={`min-w-[110px] sm:min-w-[130px] transition-all ${
                following 
                    ? 'hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50' 
                    : ''
            }`}
        >
            {processing ? (
                <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />
            ) : following ? (
                <UserMinus className="w-4 h-4 mr-2" />
            ) : (
                <UserPlus className="w-4 h-4 mr-2" />
            )}
            {following ? 'Unfollow' : 'Follow'}
        </Button>
    );
}
