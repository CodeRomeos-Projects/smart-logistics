import { useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ConfirmationStatus = 'confirmed' | 'pending' | 'hold';

type Props = {
    dealUuid: string;
    currentStatus: ConfirmationStatus;
};

export default function ConfirmationStatusSelector({ dealUuid, currentStatus }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        confirmation_status: currentStatus,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('deals.confirmation-status', dealUuid), {
            onSuccess: () => {
                // Status updated
            },
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Confirmation Status</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="confirmation_status">Status</Label>
                        <Select
                            value={data.confirmation_status}
                            onValueChange={(value) => setData('confirmation_status', value as ConfirmationStatus)}
                        >
                            <SelectTrigger id="confirmation_status">
                                <SelectValue placeholder="Select confirmation status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="confirmed">Confirmed</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="hold">Hold</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.confirmation_status && (
                            <p className="text-sm text-destructive">{errors.confirmation_status}</p>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" disabled={processing || data.confirmation_status === currentStatus}>
                            {processing ? 'Updating...' : 'Update Status'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

