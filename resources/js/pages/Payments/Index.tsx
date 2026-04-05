import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { format } from 'date-fns';
import { DollarSign, Truck, ListPlus } from 'lucide-react';
import { useState } from 'react';
import PaymentTimeline, { type TimelineTxn } from '@/components/payments/payment-timeline';
import RecordTransactionDialog from '@/components/payments/record-transaction-dialog';

type PaymentStatus = 'pending' | 'cleared' | 'credit' | 'partial';

type Payment = {
    uuid: string;
    deal_uuid: string;
    amount: number;
    payment_status: PaymentStatus;
    due_date: string | null;
    remaining_amount: number | null;
    payment_date: string | null;
    notes: string | null;
    is_overdue: boolean;
    buyer_company: { uuid: string; name: string };
    seller_company: { uuid: string; name: string };
    created_at: string;
    transactions?: TimelineTxn[] | { data: TimelineTxn[] };
};

type Props = {
    payments: { data: Payment[] };
    filters: { status?: string };
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Payments',
        href: '/payments',
    },
];

const statusColors: Record<PaymentStatus | 'default', string> = {
    pending: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
    cleared: 'bg-green-500/10 text-green-700 dark:text-green-400',
    credit: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
    partial: 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
    default: 'bg-muted text-muted-foreground',
};

function unwrapTxns(p: Payment): TimelineTxn[] {
    const t = p.transactions;
    if (!t) {
        return [];
    }
    return Array.isArray(t) ? t : t.data ?? [];
}

export default function PaymentsIndex({ payments, filters }: Props) {
    const paymentList = payments.data;
    const [txnForPayment, setTxnForPayment] = useState<string | null>(null);

    const setStatusFilter = (value: string) => {
        router.get(
            route('payments.index'),
            { status: value === 'all' ? undefined : value },
            { preserveState: true, preserveScroll: true }
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Payments Management" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
                            <p className="text-muted-foreground">
                                Monitor deal payments and ledger entries
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Status</span>
                            <Select
                                value={filters.status ?? 'all'}
                                onValueChange={setStatusFilter}
                            >
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="All statuses" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="cleared">Cleared</SelectItem>
                                    <SelectItem value="credit">Credit</SelectItem>
                                    <SelectItem value="partial">Partial</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Recent payments</CardTitle>
                            <CardDescription>Filter by status and open a deal for full context</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {paymentList.length === 0 ? (
                                <div className="py-8 text-center text-muted-foreground">
                                    No payments found.
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {paymentList.map((payment) => (
                                        <div
                                            key={payment.uuid}
                                            className="rounded-xl border bg-card/50 p-4 shadow-sm"
                                        >
                                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                                <div className="min-w-0 flex-1 space-y-2">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <DollarSign className="h-4 w-4 shrink-0 text-muted-foreground" />
                                                        <span className="text-lg font-semibold">
                                                            ₹{payment.amount.toLocaleString()}
                                                        </span>
                                                        <Badge
                                                            className={
                                                                statusColors[payment.payment_status] ??
                                                                statusColors.default
                                                            }
                                                            variant="outline"
                                                        >
                                                            {payment.payment_status}
                                                        </Badge>
                                                        {payment.is_overdue && (
                                                            <Badge
                                                                className="bg-red-500/10 text-red-700 dark:text-red-400"
                                                                variant="outline"
                                                            >
                                                                Overdue
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <div className="grid gap-1 text-sm sm:grid-cols-2">
                                                        <p>
                                                            <span className="text-muted-foreground">
                                                                Buyer:{' '}
                                                            </span>
                                                            {payment.buyer_company.name}
                                                        </p>
                                                        <p>
                                                            <span className="text-muted-foreground">
                                                                Seller:{' '}
                                                            </span>
                                                            {payment.seller_company.name}
                                                        </p>
                                                        {payment.remaining_amount != null &&
                                                            payment.remaining_amount > 0 && (
                                                                <p>
                                                                    <span className="text-muted-foreground">
                                                                        Remaining:{' '}
                                                                    </span>
                                                                    ₹
                                                                    {payment.remaining_amount.toLocaleString()}
                                                                </p>
                                                            )}
                                                        {payment.due_date && (
                                                            <p>
                                                                <span className="text-muted-foreground">
                                                                    Due:{' '}
                                                                </span>
                                                                <span
                                                                    className={
                                                                        payment.is_overdue
                                                                            ? 'font-medium text-destructive'
                                                                            : ''
                                                                    }
                                                                >
                                                                    {format(
                                                                        new Date(payment.due_date),
                                                                        'MMM dd, yyyy'
                                                                    )}
                                                                </span>
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    <Button variant="outline" size="sm" asChild>
                                                        <Link href={route('deals.show', payment.deal_uuid)}>
                                                            <Truck className="mr-1 h-3.5 w-3.5" />
                                                            Deal
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        variant="secondary"
                                                        size="sm"
                                                        type="button"
                                                        onClick={() => setTxnForPayment(payment.uuid)}
                                                    >
                                                        <ListPlus className="mr-1 h-3.5 w-3.5" />
                                                        Ledger
                                                    </Button>
                                                </div>
                                            </div>
                                            <div className="mt-4 border-t pt-4">
                                                <p className="mb-2 text-sm font-medium">Ledger</p>
                                                <PaymentTimeline transactions={unwrapTxns(payment)} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {txnForPayment !== null && (
                <RecordTransactionDialog
                    open={txnForPayment !== null}
                    onOpenChange={(o) => !o && setTxnForPayment(null)}
                    paymentUuid={txnForPayment}
                />
            )}
        </AppLayout>
    );
}
