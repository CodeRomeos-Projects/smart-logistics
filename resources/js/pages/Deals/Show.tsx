import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Truck, Ship, User, FileText, DollarSign, Calendar } from 'lucide-react';
import DocumentUpload from '@/components/deals/document-upload';
import PaymentStatusSelector from '@/components/deals/payment-status-selector';
import ConfirmationStatusSelector from '@/components/deals/confirmation-status-selector';
import DealChainVisualization from '@/components/deals/deal-chain-visualization';
import PaymentTimeline, { type TimelineTxn } from '@/components/payments/payment-timeline';
import { format } from 'date-fns';

type Document = {
    id: number;
    document_type: string;
    file_name: string;
    download_url: string | null;
    uploaded_by: {
        id: number;
        name: string;
    };
    created_at: string;
};

type Payment = {
    uuid: string;
    amount: number;
    payment_status: 'pending' | 'cleared' | 'credit' | 'partial';
    due_date: string | null;
    payment_date: string | null;
    remaining_amount: number | null;
    notes: string | null;
    is_overdue: boolean;
    transactions?: TimelineTxn[] | { data: TimelineTxn[] };
};

type Deal = {
    uuid: string;
    truck_number: string;
    vessel: {
        uuid: string;
        name: string;
    };
    buyer: {
        uuid: string;
        name: string;
    } | null;
    seller: {
        uuid: string;
        name: string;
    } | null;
    buyer_company: {
        uuid: string;
        name: string;
    } | null;
    seller_company: {
        uuid: string;
        name: string;
    } | null;
    confirmation_status: 'confirmed' | 'pending' | 'hold';
    sharing_status: 'shared' | 'pending' | 'cancelled';
    lr_number: string | null;
    remarks: string | null;
    loading_number: string | null;
    created_at: string;
    documents?: {
        data: Document[];
    } | Document[];
    payments?: {
        data: Payment[];
    } | Payment[];
    permissions: {
        can_set_payment_status: boolean;
        can_set_confirmation_status: boolean;
    };
};

type Props = {
    deal: Deal;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Deals',
        href: '/deals',
    },
    {
        title: 'Deal Details',
        href: '#',
    },
];

const statusColors = {
    confirmed: 'bg-green-500/10 text-green-700 dark:text-green-400',
    pending: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
    hold: 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
    shared: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
    cancelled: 'bg-red-500/10 text-red-700 dark:text-red-400',
    cleared: 'bg-green-500/10 text-green-700 dark:text-green-400',
    credit: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
    partial: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
    overdue: 'bg-red-500/10 text-red-700 dark:text-red-400',
};

function unwrapTxns(p: Payment): TimelineTxn[] {
    const t = p.transactions;
    if (!t) {
        return [];
    }
    return Array.isArray(t) ? t : t.data ?? [];
}

export default function DealsShow({ deal }: Props) {
    const documentsList = Array.isArray(deal.documents) ? deal.documents : (deal.documents?.data || []);
    const paymentsList = Array.isArray(deal.payments) ? deal.payments : (deal.payments?.data || []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Deal - ${deal.truck_number}`} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                    {/* Header */}
                    <div className="flex items-center gap-4">
                        <Link href={route('deals.index')}>
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <h1 className="text-2xl font-bold">{deal.truck_number}</h1>
                                <Badge
                                    className={statusColors[deal.confirmation_status]}
                                    variant="outline"
                                >
                                    {deal.confirmation_status}
                                </Badge>
                                {deal.sharing_status === 'cancelled' && (
                                    <Badge className={statusColors.cancelled} variant="outline">
                                        Cancelled
                                    </Badge>
                                )}
                            </div>
                            <p className="text-muted-foreground">
                                Created on {format(new Date(deal.created_at), 'MMM dd, yyyy HH:mm')}
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        {/* Deal Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Deal Information</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <Truck className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Truck Number</p>
                                        <p className="font-medium">{deal.truck_number}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Ship className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Vessel</p>
                                        <p className="font-medium">{deal.vessel.name}</p>
                                    </div>
                                </div>

                                {deal.seller_company && (
                                    <div className="flex items-center gap-2">
                                        <User className="h-4 w-4 text-muted-foreground" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Seller</p>
                                            <p className="font-medium">{deal.seller_company.name}</p>
                                        </div>
                                    </div>
                                )}

                                {deal.buyer_company && (
                                    <div className="flex items-center gap-2">
                                        <User className="h-4 w-4 text-muted-foreground" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Buyer</p>
                                            <p className="font-medium">{deal.buyer_company.name}</p>
                                        </div>
                                    </div>
                                )}

                                {deal.lr_number && (
                                    <div>
                                        <p className="text-sm text-muted-foreground">LR Number</p>
                                        <p className="font-medium">{deal.lr_number}</p>
                                    </div>
                                )}

                                {deal.loading_number && (
                                    <div>
                                        <p className="text-sm text-muted-foreground">Loading Number</p>
                                        <p className="font-medium">{deal.loading_number}</p>
                                    </div>
                                )}

                                {deal.remarks && (
                                    <div>
                                        <p className="text-sm text-muted-foreground">Remarks</p>
                                        <p className="font-medium">{deal.remarks}</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* Status Management */}
                        <div className="space-y-6">
                            {deal.permissions?.can_set_confirmation_status && (
                                <ConfirmationStatusSelector
                                    dealUuid={deal.uuid}
                                    currentStatus={deal.confirmation_status}
                                />
                            )}
                            {deal.permissions?.can_set_payment_status && (
                                <PaymentStatusSelector
                                    dealUuid={deal.uuid}
                                    currentStatus={paymentsList[0]?.payment_status}
                                    defaultAmount={paymentsList[0]?.amount}
                                    defaultDueDate={paymentsList[0]?.due_date}
                                    defaultRemaining={paymentsList[0]?.remaining_amount ?? undefined}
                                    defaultNotes={paymentsList[0]?.notes}
                                />
                            )}
                        </div>
                    </div>

                    {/* Documents */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Documents</CardTitle>
                            <CardDescription>Upload and manage deal documents</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-4 md:grid-cols-3">
                                <DocumentUpload
                                    dealUuid={deal.uuid}
                                    documentType="gatepass"
                                    title="Gate Pass"
                                    description="Upload gate pass document"
                                />
                                <DocumentUpload
                                    dealUuid={deal.uuid}
                                    documentType="sale-bill"
                                    title="Sale Bill"
                                    description="Upload sale bill document"
                                />
                                <DocumentUpload
                                    dealUuid={deal.uuid}
                                    documentType="purchase-bill"
                                    title="Purchase Bill"
                                    description="Upload purchase bill document"
                                />
                            </div>

                            {documentsList.length > 0 && (
                                <div className="space-y-2">
                                    <h3 className="font-semibold">Uploaded Documents</h3>
                                    <div className="space-y-2">
                                        {documentsList.map((doc) => (
                                            <div
                                                key={doc.id}
                                                className="flex items-center justify-between rounded-lg border p-3"
                                            >
                                                <div className="flex items-center gap-2">
                                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                                    <div>
                                                        <p className="font-medium">{doc.file_name}</p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {doc.document_type} • Uploaded by {doc.uploaded_by.name} •{' '}
                                                            {format(new Date(doc.created_at), 'MMM dd, yyyy')}
                                                        </p>
                                                    </div>
                                                </div>
                                                {doc.download_url && (
                                                    <a
                                                        href={doc.download_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <Button variant="outline" size="sm">
                                                            Download
                                                        </Button>
                                                    </a>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Payments */}
                    {paymentsList.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Payments</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {paymentsList.map((payment) => (
                                        <div
                                            key={payment.uuid}
                                            className="flex items-center justify-between rounded-lg border p-4"
                                        >
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                                    <span className="font-semibold">
                                                        ₹{payment.amount.toLocaleString()}
                                                    </span>
                                                    <Badge
                                                        className={
                                                            statusColors[payment.payment_status] ??
                                                            statusColors.pending
                                                        }
                                                        variant="outline"
                                                    >
                                                        {payment.payment_status}
                                                    </Badge>
                                                    {payment.is_overdue && (
                                                        <Badge className={statusColors.overdue} variant="outline">
                                                            Overdue
                                                        </Badge>
                                                    )}
                                                </div>
                                                {payment.due_date && (
                                                    <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                                                        <Calendar className="h-3 w-3" />
                                                        <span>Due: {format(new Date(payment.due_date), 'MMM dd, yyyy')}</span>
                                                    </div>
                                                )}
                                                {payment.notes && (
                                                    <p className="mt-1 text-sm text-muted-foreground">{payment.notes}</p>
                                                )}
                                                <div className="mt-3 border-t pt-3">
                                                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                                                        Ledger
                                                    </p>
                                                    <PaymentTimeline transactions={unwrapTxns(payment)} />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Deal Chain */}
                    <DealChainVisualization dealUuid={deal.uuid} />
                </div>
            </div>
        </AppLayout>
    );
}

