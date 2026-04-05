import { useForm } from '@inertiajs/react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    paymentUuid: string;
};

export default function RecordTransactionDialog({ open, onOpenChange, paymentUuid }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        amount: 0,
        transaction_type: 'payment' as 'payment' | 'adjustment',
        transaction_date: new Date().toISOString().slice(0, 10),
        payment_method: '',
        reference_number: '',
        notes: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('payments.transactions.store', paymentUuid), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                onOpenChange(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Record payment / adjustment</DialogTitle>
                    <DialogDescription>Add a ledger line for this payment.</DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="space-y-3">
                    <div className="space-y-2">
                        <Label>Amount (₹)</Label>
                        <Input
                            type="number"
                            min={0.01}
                            step="0.01"
                            value={data.amount}
                            onChange={(e) => setData('amount', parseFloat(e.target.value) || 0)}
                            required
                        />
                        {errors.amount && (
                            <p className="text-sm text-destructive">{errors.amount}</p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label>Type</Label>
                        <Select
                            value={data.transaction_type}
                            onValueChange={(v) =>
                                setData('transaction_type', v as 'payment' | 'adjustment')
                            }
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="payment">Payment</SelectItem>
                                <SelectItem value="adjustment">Adjustment</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label>Date</Label>
                        <Input
                            type="date"
                            value={data.transaction_date}
                            onChange={(e) => setData('transaction_date', e.target.value)}
                            required
                        />
                        {errors.transaction_date && (
                            <p className="text-sm text-destructive">{errors.transaction_date}</p>
                        )}
                    </div>
                    <div className="space-y-2">
                        <Label>Method (optional)</Label>
                        <Input
                            value={data.payment_method}
                            onChange={(e) => setData('payment_method', e.target.value)}
                            placeholder="NEFT, UPI, cheque…"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Reference (optional)</Label>
                        <Input
                            value={data.reference_number}
                            onChange={(e) => setData('reference_number', e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Notes (optional)</Label>
                        <Input value={data.notes} onChange={(e) => setData('notes', e.target.value)} />
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving…' : 'Save'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
