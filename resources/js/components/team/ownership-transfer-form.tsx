import { useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import UserSearch from './user-search';
import { Loader2 } from 'lucide-react';

type Props = {
    companyId: number;
    onSuccess?: () => void;
};

export default function OwnershipTransferForm({ companyId, onSuccess }: Props) {
    const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
    const [searchValue, setSearchValue] = useState('');

    const { data, setData, post, processing, errors, reset } = useForm({
        to_user_id: null as number | null,
    });

    const handleUserSelect = (userId: number | null) => {
        setSelectedUserId(userId);
        setData('to_user_id', userId);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('team.ownership-transfer'), {
            onSuccess: () => {
                reset();
                setSelectedUserId(null);
                setSearchValue('');
                onSuccess?.();
            },
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Request Ownership Transfer</CardTitle>
                <CardDescription>
                    Transfer company ownership to another member
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="to_user">Transfer To *</Label>
                        <UserSearch
                            value={searchValue}
                            selectedUserId={selectedUserId}
                            onSelect={(userId, userName) => {
                                handleUserSelect(userId);
                                setSearchValue(userName);
                            }}
                            placeholder="Search user by name or phone..."
                            error={errors.to_user_id}
                            companyId={companyId}
                        />
                        {errors.to_user_id && (
                            <p className="text-sm text-destructive">{errors.to_user_id}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-2">
                        <Button type="submit" disabled={processing || !selectedUserId}>
                            {processing ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Requesting...
                                </>
                            ) : (
                                'Request Transfer'
                            )}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

