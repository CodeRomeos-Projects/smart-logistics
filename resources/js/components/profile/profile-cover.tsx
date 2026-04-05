import { useRef } from 'react';
import { Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getUserInitials } from '@/lib/social-utils';

type Props = {
    name: string;
    avatarPreview: string;
    coverPreview: string;
    isEditing: boolean;
    onAvatarChange: (file: File) => void;
    onCoverChange: (file: File) => void;
};

export default function ProfileCover({ name, avatarPreview, coverPreview, isEditing, onAvatarChange, onCoverChange }: Props) {
    const avatarInputRef = useRef<HTMLInputElement>(null);
    const coverInputRef = useRef<HTMLInputElement>(null);

    const handleAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) onAvatarChange(file);
    };

    const handleCoverFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) onCoverChange(file);
    };

    return (
        <>
            {/* Cover Area */}
            <div className="h-36 sm:h-48 md:h-64 bg-muted relative group">
                {coverPreview ? (
                    <img src={coverPreview} className="absolute inset-0 w-full h-full object-cover" alt="Cover" />
                ) : (
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 dark:from-primary/10 dark:via-primary/5 dark:to-transparent" />
                )}

                {/* Subtle overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                
                {isEditing && (
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
                        <input type="file" ref={coverInputRef} className="hidden" accept="image/*" onChange={handleCoverFile} />
                        <Button 
                            variant="secondary" 
                            size="sm" 
                            onClick={() => coverInputRef.current?.click()} 
                            className="backdrop-blur-md bg-background/70 hover:bg-background/90 shadow-md border border-border/50 text-xs sm:text-sm"
                        >
                            <Camera className="w-4 h-4 mr-1.5" />
                            <span className="hidden sm:inline">Change Cover</span>
                            <span className="sm:hidden">Cover</span>
                        </Button>
                    </div>
                )}
            </div>

            {/* Avatar - positioned to overlap cover */}
            <div className="px-4 sm:px-6 -mt-14 sm:-mt-16 md:-mt-20 relative z-10">
                <div className="relative inline-block">
                    <Avatar className="w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 border-4 border-card shadow-lg ring-2 ring-background">
                        <AvatarImage src={avatarPreview || undefined} />
                        <AvatarFallback className="text-3xl sm:text-4xl font-semibold bg-muted">{getUserInitials(name)}</AvatarFallback>
                    </Avatar>
                    {isEditing && (
                        <>
                            <input type="file" ref={avatarInputRef} className="hidden" accept="image/*" onChange={handleAvatarFile} />
                            <button 
                                onClick={() => avatarInputRef.current?.click()}
                                className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 p-2 sm:p-2.5 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 ring-2 ring-background"
                            >
                                <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
