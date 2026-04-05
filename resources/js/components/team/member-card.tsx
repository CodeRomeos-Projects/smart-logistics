import { useForm } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreVertical, UserCog, Trash2, Shield, User } from 'lucide-react';
import { useInitials } from '@/hooks/use-initials';
import { useState } from 'react';
import UpdateMemberRoleDialog from './update-member-role-dialog';

type Member = {
    uuid: string;
    role: 'admin' | 'employee';
    designation: string | null;
    status: 'pending' | 'approved' | 'rejected';
    user: {
        uuid: string;
        name: string;
        email: string | null;
        phone: string;
    };
    approved_at: string | null;
};

type Props = {
    member: Member;
    currentUserUuid: string;
    isCurrentUserAdmin: boolean;
    onUpdate?: () => void;
};

export default function MemberCard({ member, currentUserUuid, isCurrentUserAdmin, onUpdate }: Props) {
    const getInitials = useInitials();
    const [showUpdateDialog, setShowUpdateDialog] = useState(false);
    const { delete: remove, processing } = useForm();

    const isOwnProfile = member.user.uuid === currentUserUuid;
    const canManage = isCurrentUserAdmin && !isOwnProfile;

    const handleRemove = () => {
        if (confirm('Are you sure you want to remove this member?')) {
            remove(route('team.members.remove', member.uuid), {
                onSuccess: () => {
                    onUpdate?.();
                },
            });
        }
    };

    return (
        <>
            <Card>
                <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                            <Avatar className="h-10 w-10">
                                <AvatarFallback className="rounded-lg bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                                    {getInitials(member.user.name)}
                                </AvatarFallback>
                            </Avatar>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold">{member.user.name}</span>
                                    <Badge
                                        variant="outline"
                                        className={
                                            member.role === 'admin'
                                                ? 'bg-blue-500/10 text-blue-700 dark:text-blue-400'
                                                : ''
                                        }
                                    >
                                        {member.role === 'admin' ? (
                                            <Shield className="mr-1 h-3 w-3" />
                                        ) : (
                                            <User className="mr-1 h-3 w-3" />
                                        )}
                                        {member.role}
                                    </Badge>
                                    {member.status === 'pending' && (
                                        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400">
                                            Pending
                                        </Badge>
                                    )}
                                </div>

                                <div className="mt-1 space-y-1 text-sm text-muted-foreground">
                                    {member.designation && <p>{member.designation}</p>}
                                    {member.user.email && <p>{member.user.email}</p>}
                                    <p>{member.user.phone}</p>
                                    {member.approved_at && (
                                        <p className="text-xs">
                                            Approved: {new Date(member.approved_at).toLocaleDateString()}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {canManage && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => setShowUpdateDialog(true)}>
                                        <UserCog className="mr-2 h-4 w-4" />
                                        Update Role
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={handleRemove} className="text-destructive">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Remove Member
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>
                </CardContent>
            </Card>

            {showUpdateDialog && (
                <UpdateMemberRoleDialog
                    member={member}
                    open={showUpdateDialog}
                    onClose={() => setShowUpdateDialog(false)}
                    onSuccess={() => {
                        setShowUpdateDialog(false);
                        onUpdate?.();
                    }}
                />
            )}
        </>
    );
}

