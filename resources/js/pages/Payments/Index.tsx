import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { DollarSign, Truck } from 'lucide-react';

type Payment = {
    id: number;
    deal_id: number;
    amount: number;
    payment_status: 'paid' | 'pending' | 'partial' | 'overdue';
    due_date: string | null;
    remaining_amount: number | null;
    payment_date: string | null;
    notes: string | null;
    is_overdue: boolean;
    buyer_company: { id: number; name: string };
    seller_company: { id: number; name: string };
    created_at: string;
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

const statusColors = {
    paid: 'bg-green-500/10 text-green-700 dark:text-green-400',
    pending: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
    partial: 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
    overdue: 'bg-red-500/10 text-red-700 dark:text-red-400',
};

export default function PaymentsIndex({ payments, filters }: Props) {
    const paymentList = payments.data;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Payments Management" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                    {/* Header */}
                    <div>
                        <h1 className="text-2xl font-bold">Payments Management</h1>
                        <p className="text-muted-foreground">Monitor and manage all deal payments</p>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Payments</CardTitle>
                            <CardDescription>Track pending and completed payments</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {paymentList.length === 0 ? (
                                <div className="text-center py-8 text-muted-foreground">
                                    No payments found.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {paymentList.map((payment) => (
                                        <div key={payment.id} className="flex items-center justify-between rounded-lg border p-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                                    <span className="font-semibold text-lg">
                                                        ₹{payment.amount.toLocaleString()}
                                                    </span>
                                                    <Badge className={statusColors[payment.payment_status]} variant="outline">
                                                        {payment.payment_status}
                                                    </Badge>
                                                    {payment.is_overdue && (
                                                        <Badge className={statusColors.overdue} variant="outline">
                                                            Overdue
                                                        </Badge>
                                                    )}
                                                </div>
                                                <div className="grid grid-cols-2 gap-4 text-sm mt-2">
                                                    <div>
                                                        <span className="text-muted-foreground">From: </span>
                                                        <span className="font-medium">{payment.buyer_company.name}</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-muted-foreground">To: </span>
                                                        <span className="font-medium">{payment.seller_company.name}</span>
                                                    </div>
                                                    {payment.remaining_amount && (
                                                        <div>
                                                            <span className="text-muted-foreground">Remaining: </span>
                                                            <span className="font-medium text-orange-600">₹{payment.remaining_amount.toLocaleString()}</span>
                                                        </div>
                                                    )}
                                                    {payment.due_date && (
                                                        <div>
                                                            <span className="text-muted-foreground">Due: </span>
                                                            <span className={payment.is_overdue ? 'text-red-600 font-medium' : ''}>
                                                                {format(new Date(payment.due_date), 'MMM dd, yyyy')}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="ml-4 flex flex-col items-end gap-2">
                                                <Link href={route('deals.show', payment.deal_id)}>
                                                    <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                                                        <Truck className="h-3 w-3 mr-1" />
                                                        View Deal
                                                    </Badge>
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
