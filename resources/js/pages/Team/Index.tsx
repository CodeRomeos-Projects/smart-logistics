import MemberCard from '@/components/team/member-card';
import OwnershipTransferForm from '@/components/team/ownership-transfer-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { ArrowRightLeft, Check, UserPlus, Users, X } from 'lucide-react';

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

type OwnershipTransfer = {
    uuid: string;
    from_user: {
        uuid: string;
        name: string;
    };
    to_user: {
        uuid: string;
        name: string;
    };
    status: 'pending' | 'completed' | 'rejected';
    requested_at: string;
};

type Props = {
    members: {
        data: Member[];
    };
    pendingMembers: {
        data: Member[];
    };
    pendingTransfers: OwnershipTransfer[];
    isAdmin: boolean;
    companyUuid: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Team',
        href: '/team',
    },
];

export default function TeamIndex({ members, pendingMembers, pendingTransfers, isAdmin, companyUuid }: Props) {
    const { auth } = usePage<SharedData>().props;
    const membersList = members.data;
    const pendingMembersList = pendingMembers.data;

    const handleApproveMember = (memberUuid: string) => {
        router.post(
            route('team.members.approve', memberUuid),
            {
                approve: true,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleRejectMember = (memberUuid: string) => {
        router.post(
            route('team.members.approve', memberUuid),
            {
                approve: false,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleApproveTransfer = (transferUuid: string) => {
        router.post(
            route('team.ownership-transfer.approve', transferUuid),
            {
                approve: true,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const handleRejectTransfer = (transferUuid: string) => {
        router.post(
            route('team.ownership-transfer.approve', transferUuid),
            {
                approve: false,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Team Management" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                    {/* Header */}
                    <div>
                        <h1 className="text-2xl font-bold">Team Management</h1>
                        <p className="text-muted-foreground">Manage your team members and company ownership</p>
                    </div>

                    {/* Tabs */}
                    <Tabs defaultValue="members" className="w-full">
                        <TabsList>
                            <TabsTrigger value="members">
                                <Users className="mr-2 h-4 w-4" />
                                Members ({membersList.length})
                            </TabsTrigger>
                            <TabsTrigger value="pending">
                                <UserPlus className="mr-2 h-4 w-4" />
                                Pending ({pendingMembersList.length})
                            </TabsTrigger>
                            <TabsTrigger value="transfers">
                                <ArrowRightLeft className="mr-2 h-4 w-4" />
                                Ownership Transfers ({pendingTransfers.length})
                            </TabsTrigger>
                        </TabsList>

                        {/* Members Tab */}
                        <TabsContent value="members" className="space-y-6">
                            {membersList.length === 0 ? (
                                <Card>
                                    <CardContent className="text-muted-foreground py-8 text-center">
                                        <p>No approved members yet.</p>
                                    </CardContent>
                                </Card>
                            ) : (
                                <div className="grid gap-4 md:grid-cols-2">
                                    {membersList.map((member) => (
                                        <MemberCard key={member.uuid} member={member} currentUserUuid={auth.user.uuid} isCurrentUserAdmin={isAdmin} />
                                    ))}
                                </div>
                            )}
                        </TabsContent>

                        {/* Pending Members Tab */}
                        <TabsContent value="pending" className="space-y-6">
                            {isAdmin && pendingMembersList.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Pending Member Requests</CardTitle>
                                        <CardDescription>Approve or reject member requests</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        {pendingMembersList.map((member) => (
                                            <div key={member.uuid} className="flex items-center justify-between rounded-lg border p-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-semibold">{member.user.name}</span>
                                                        <Badge variant="outline">Pending</Badge>
                                                    </div>
                                                    <div className="text-muted-foreground mt-1 text-sm">
                                                        {member.user.email && <p>{member.user.email}</p>}
                                                        <p>{member.user.phone}</p>
                                                        {member.designation && <p>{member.designation}</p>}
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button size="sm" onClick={() => handleApproveMember(member.uuid)}>
                                                        <Check className="mr-2 h-4 w-4" />
                                                        Approve
                                                    </Button>
                                                    <Button size="sm" variant="destructive" onClick={() => handleRejectMember(member.uuid)}>
                                                        <X className="mr-2 h-4 w-4" />
                                                        Reject
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            )}

                            {pendingMembersList.length === 0 && (
                                <Card>
                                    <CardContent className="text-muted-foreground py-8 text-center">
                                        <p>No pending member requests.</p>
                                    </CardContent>
                                </Card>
                            )}
                        </TabsContent>

                        {/* Ownership Transfers Tab */}
                        <TabsContent value="transfers" className="space-y-6">
                            {isAdmin && <OwnershipTransferForm companyUuid={companyUuid} />}

                            {pendingTransfers.length > 0 && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Pending Ownership Transfers</CardTitle>
                                        <CardDescription>Review and approve ownership transfer requests</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        {pendingTransfers.map((transfer) => (
                                            <div key={transfer.uuid} className="flex items-center justify-between rounded-lg border p-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-semibold">{transfer.from_user.name}</span>
                                                        <ArrowRightLeft className="text-muted-foreground h-4 w-4" />
                                                        <span className="font-semibold">{transfer.to_user.name}</span>
                                                        <Badge variant="outline">Pending</Badge>
                                                    </div>
                                                    <div className="text-muted-foreground mt-1 text-sm">
                                                        Requested: {format(new Date(transfer.requested_at), 'MMM dd, yyyy HH:mm')}
                                                    </div>
                                                </div>
                                                {isAdmin && (
                                                    <div className="flex gap-2">
                                                        <Button size="sm" onClick={() => handleApproveTransfer(transfer.uuid)}>
                                                            <Check className="mr-2 h-4 w-4" />
                                                            Approve
                                                        </Button>
                                                        <Button size="sm" variant="destructive" onClick={() => handleRejectTransfer(transfer.uuid)}>
                                                            <X className="mr-2 h-4 w-4" />
                                                            Reject
                                                        </Button>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            )}

                            {pendingTransfers.length === 0 && (
                                <Card>
                                    <CardContent className="text-muted-foreground py-8 text-center">
                                        <p>No pending ownership transfers.</p>
                                    </CardContent>
                                </Card>
                            )}
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </AppLayout>
    );
}
