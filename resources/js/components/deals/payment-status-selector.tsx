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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

export type PaymentStatusValue = 'pending' | 'cleared' | 'credit' | 'partial';

type Props = {
    dealUuid: string;
    currentStatus?: PaymentStatusValue;
    defaultAmount?: number;
    defaultDueDate?: string | null;
    defaultRemaining?: number | null;
    defaultNotes?: string | null;
};

export default function PaymentStatusSelector({
    dealUuid,
    currentStatus,
    defaultAmount = 0,
    defaultDueDate,
    defaultRemaining,
    defaultNotes,
}: Props) {
    const { data, setData, put, processing, errors, transform, reset } = useForm({
        payment_status: (currentStatus || 'pending') as PaymentStatusValue,
        amount: defaultAmount,
        due_date: defaultDueDate || '',
        remaining_amount: defaultRemaining != null ? String(defaultRemaining) : '',
        notes: defaultNotes || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        transform((form) => {
            const status = form.payment_status;
            const payload: Record<string, unknown> = {
                payment_status: status,
                amount: Number(form.amount),
                notes: form.notes || null,
            };
            if (status === 'credit' || status === 'partial') {
                payload.due_date = form.due_date || null;
            }
            if (status === 'partial') {
                payload.remaining_amount =
                    form.remaining_amount === '' ? null : Number(form.remaining_amount);
            }
            return payload;
        });
        put(route('payments.update-status', dealUuid), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
            },
        });
    };

    const needsDueDate = data.payment_status === 'credit' || data.payment_status === 'partial';
    const needsRemaining = data.payment_status === 'partial';

    return (
        <Card>
            <CardHeader>
                <CardTitle>Payment Status</CardTitle>
                <CardDescription>
                    Only the seller can update payment. Use <strong>Cleared</strong> when fully paid.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="payment_status">Status</Label>
                        <Select
                            value={data.payment_status}
                            onValueChange={(value) =>
                                setData('payment_status', value as PaymentStatusValue)
                            }
                        >
                            <SelectTrigger id="payment_status">
                                <SelectValue placeholder="Select payment status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="cleared">Cleared (paid in full)</SelectItem>
                                <SelectItem value="credit">Credit (due later)</SelectItem>
                                <SelectItem value="partial">Partial</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.payment_status && (
                            <p className="text-sm text-destructive">{errors.payment_status}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount (₹)</Label>
                        <Input
                            id="amount"
                            type="number"
                            min={0}
                            step="0.01"
                            value={data.amount}
                            onChange={(e) => setData('amount', parseFloat(e.target.value) || 0)}
                        />
                        {errors.amount && <p className="text-sm text-destructive">{errors.amount}</p>}
                    </div>

                    {needsDueDate && (
                        <div className="flex flex-col space-y-2">
                            <Label htmlFor="due_date">Due date</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        id="due_date"
                                        variant={'outline'}
                                        className={cn(
                                            'w-full justify-start text-left font-normal',
                                            !data.due_date && 'text-muted-foreground'
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {data.due_date ? format(new Date(data.due_date), 'PPP') : <span>Pick a date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-full0" align="start">
                                    <Calendar
                                        className="w-full"
                                        mode="single"
                                        selected={data.due_date ? new Date(data.due_date) : undefined}
                                        onSelect={(date) => setData('due_date', date ? format(date, 'yyyy-MM-dd') : '')}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                            {errors.due_date && (
                                <p className="text-sm text-destructive">{errors.due_date}</p>
                            )}
                        </div>
                    )}

                    {needsRemaining && (
                        <div className="space-y-2">
                            <Label htmlFor="remaining_amount">Remaining amount (₹)</Label>
                            <Input
                                id="remaining_amount"
                                type="number"
                                min={0}
                                step="0.01"
                                value={data.remaining_amount}
                                onChange={(e) => setData('remaining_amount', e.target.value)}
                            />
                            {errors.remaining_amount && (
                                <p className="text-sm text-destructive">{errors.remaining_amount}</p>
                            )}
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="notes">Notes (optional)</Label>
                        <Input
                            id="notes"
                            value={data.notes}
                            onChange={(e) => setData('notes', e.target.value)}
                        />
                        {errors.notes && <p className="text-sm text-destructive">{errors.notes}</p>}
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Updating...' : 'Update payment'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
