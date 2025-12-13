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

type PaymentStatus = 'paid' | 'pending' | 'partial' | 'overdue';

type Props = {
    dealId: number;
    currentStatus?: PaymentStatus;
};

export default function PaymentStatusSelector({ dealId, currentStatus }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        payment_status: currentStatus || 'pending',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('payments.update-status', dealId), {
            onSuccess: () => {
                // Status updated
            },
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Payment Status</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="payment_status">Status</Label>
                        <Select
                            value={data.payment_status}
                            onValueChange={(value) => setData('payment_status', value as PaymentStatus)}
                        >
                            <SelectTrigger id="payment_status">
                                <SelectValue placeholder="Select payment status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="paid">Paid</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="partial">Partial</SelectItem>
                                <SelectItem value="overdue">Overdue</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.payment_status && (
                            <p className="text-sm text-destructive">{errors.payment_status}</p>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" disabled={processing || data.payment_status === currentStatus}>
                            {processing ? 'Updating...' : 'Update Status'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

