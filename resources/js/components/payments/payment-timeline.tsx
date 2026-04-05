import { format } from 'date-fns';

export type TimelineTxn = {
    id: number;
    amount: number;
    transaction_type: 'payment' | 'adjustment';
    transaction_date: string;
    payment_method: string | null;
    reference_number: string | null;
    notes: string | null;
    created_by?: { id: number; name: string };
};

type Props = {
    transactions: TimelineTxn[];
};

export default function PaymentTimeline({ transactions }: Props) {
    if (!transactions.length) {
        return (
            <p className="text-sm text-muted-foreground">No ledger entries yet.</p>
        );
    }

    return (
        <ul className="space-y-3 border-l-2 border-muted pl-4">
            {transactions.map((t) => (
                <li key={t.id} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-foreground">
                            ₹{t.amount.toLocaleString()}{' '}
                            <span className="text-muted-foreground font-normal">
                                ({t.transaction_type})
                            </span>
                        </span>
                        <span className="text-xs text-muted-foreground">
                            {format(new Date(t.transaction_date), 'MMM d, yyyy')}
                        </span>
                    </div>
                    {t.payment_method && (
                        <p className="text-xs text-muted-foreground">Via {t.payment_method}</p>
                    )}
                    {t.reference_number && (
                        <p className="text-xs text-muted-foreground">Ref: {t.reference_number}</p>
                    )}
                    {t.notes && <p className="mt-1 text-xs text-muted-foreground">{t.notes}</p>}
                    {t.created_by && (
                        <p className="mt-1 text-xs text-muted-foreground">By {t.created_by.name}</p>
                    )}
                </li>
            ))}
        </ul>
    );
}
