import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import StockChart from '@/components/stock/stock-chart';
import AdjustStockForm from '@/components/stock/adjust-stock-form';
import { ArrowLeft, Ship, Calendar, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Vessel = {
    uuid: string;
    name: string;
    arrival_date: string | null;
    port: string | null;
    unloading_location: string | null;
};

type Stock = {
    id: number;
    total_quantity: number;
    sold_quantity: number;
    remaining_quantity: number;
    sold_percentage: number;
    remaining_percentage: number;
};

type Transaction = {
    id: number;
    transaction_type: 'purchase' | 'sale';
    quantity: number;
    rate_per_mt: number | null;
    date: string;
    party_company: {
        uuid: string;
        name: string;
    } | null;
};

type Props = {
    vessel: Vessel;
    stock: Stock | null;
    transactions: Transaction[];
    view: 'purchase' | 'sale';
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Stock',
        href: '/stock',
    },
    {
        title: 'Vessel Detail',
        href: '#',
    },
];

export default function StockVesselDetail({ vessel, stock, transactions, view }: Props) {
    const handleViewChange = (value: string) => {
        router.get(
            route('stock.vessels.show', vessel.uuid),
            { view: value },
            { preserveState: true }
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Stock - ${vessel.name}`} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                    {/* Header */}
                    <div className="flex items-center gap-4">
                        <Link href={route('stock.index')}>
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <Ship className="h-5 w-5 text-muted-foreground" />
                                <h1 className="text-2xl font-bold">{vessel.name}</h1>
                            </div>
                            <div className="mt-1 flex flex-wrap gap-4 text-sm text-muted-foreground">
                                {vessel.arrival_date && (
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-3 w-3" />
                                        <span>
                                            Arrival: {format(new Date(vessel.arrival_date), 'MMM dd, yyyy')}
                                        </span>
                                    </div>
                                )}
                                {vessel.port && <span>Port: {vessel.port}</span>}
                                {vessel.unloading_location && (
                                    <span>Location: {vessel.unloading_location}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-2">
                        {/* Stock Overview */}
                        {stock && (
                            <div>
                                <StockChart stock={stock} title="Stock Overview" />
                            </div>
                        )}

                        {/* Adjust Stock Form */}
                        <div>
                            <AdjustStockForm
                                vessel={vessel}
                                currentStock={
                                    stock
                                        ? {
                                              total_quantity: stock.total_quantity,
                                              sold_quantity: stock.sold_quantity,
                                          }
                                        : undefined
                                }
                            />
                        </div>
                    </div>

                    {/* Transactions */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Transactions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Tabs value={view} onValueChange={handleViewChange}>
                                <TabsList>
                                    <TabsTrigger value="purchase">Purchase</TabsTrigger>
                                    <TabsTrigger value="sale">Sale</TabsTrigger>
                                </TabsList>

                                <TabsContent value="purchase" className="mt-4">
                                    {transactions.length === 0 ? (
                                        <div className="py-8 text-center text-muted-foreground">
                                            <p>No purchase transactions yet.</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {transactions.map((transaction) => (
                                                <div
                                                    key={transaction.id}
                                                    className="flex items-center justify-between rounded-lg border p-4"
                                                >
                                                    <div className="flex-1 space-y-1">
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-semibold">
                                                                {transaction.quantity.toLocaleString()} MT
                                                            </span>
                                                            {transaction.party_company && (
                                                                <span className="text-sm text-muted-foreground">
                                                                    from {transaction.party_company.name}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                            <div className="flex items-center gap-1">
                                                                <Calendar className="h-3 w-3" />
                                                                <span>
                                                                    {format(
                                                                        new Date(transaction.date),
                                                                        'MMM dd, yyyy'
                                                                    )}
                                                                </span>
                                                            </div>
                                                            {transaction.rate_per_mt && (
                                                                <span>
                                                                    Rate: ₹{transaction.rate_per_mt.toLocaleString()}/MT
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </TabsContent>

                                <TabsContent value="sale" className="mt-4">
                                    {transactions.length === 0 ? (
                                        <div className="py-8 text-center text-muted-foreground">
                                            <p>No sale transactions yet.</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {transactions.map((transaction) => (
                                                <div
                                                    key={transaction.id}
                                                    className="flex items-center justify-between rounded-lg border p-4"
                                                >
                                                    <div className="flex-1 space-y-1">
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-semibold">
                                                                {transaction.quantity.toLocaleString()} MT
                                                            </span>
                                                            {transaction.party_company && (
                                                                <span className="text-sm text-muted-foreground">
                                                                    to {transaction.party_company.name}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                            <div className="flex items-center gap-1">
                                                                <Calendar className="h-3 w-3" />
                                                                <span>
                                                                    {format(
                                                                        new Date(transaction.date),
                                                                        'MMM dd, yyyy'
                                                                    )}
                                                                </span>
                                                            </div>
                                                            {transaction.rate_per_mt && (
                                                                <span>
                                                                    Rate: ₹{transaction.rate_per_mt.toLocaleString()}/MT
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}

