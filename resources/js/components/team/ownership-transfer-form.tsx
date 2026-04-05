import { useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import UserSearch from './user-search';
import { Loader2 } from 'lucide-react';

type Props = {
    companyUuid: string;
    onSuccess?: () => void;
};

export default function OwnershipTransferForm({ companyUuid, onSuccess }: Props) {
    const [selectedUserUuid, setSelectedUserUuid] = useState<string | null>(null);
    const [searchValue, setSearchValue] = useState('');

    const { data, setData, post, processing, errors, reset } = useForm({
        to_user_uuid: null as string | null,
    });

    const handleUserSelect = (userUuid: string | null) => {
        setSelectedUserUuid(userUuid);
        setData('to_user_uuid', userUuid);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('team.ownership-transfer'), {
            onSuccess: () => {
                reset();
                setSelectedUserUuid(null);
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
                            selectedUserUuid={selectedUserUuid}
                            onSelect={(userUuid, userName) => {
                                handleUserSelect(userUuid);
                                setSearchValue(userName);
                            }}
                            placeholder="Search user by name or phone..."
                            error={errors.to_user_uuid}
                            companyUuid={companyUuid}
                        />
                        {errors.to_user_uuid && (
                            <p className="text-sm text-destructive">{errors.to_user_uuid}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-2">
                        <Button type="submit" disabled={processing || !selectedUserUuid}>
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

