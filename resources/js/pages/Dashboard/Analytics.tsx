import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Calendar, Filter } from 'lucide-react';
import MetricsCard from '@/components/dashboard/metrics-card';
import LoadingChart from '@/components/dashboard/loading-chart';
import StockOverview from '@/components/dashboard/stock-overview';
import { TrendingUp, Package, DollarSign, FileText } from 'lucide-react';

type LoadingData = {
    date: string;
    loaded: number;
    cancelled: number;
    total: number;
};

type StockData = {
    vessel_id: number;
    vessel_name: string;
    total_quantity: number;
    sold_quantity: number;
    remaining_quantity: number;
};

type DealStats = {
    today: number;
    this_week: number;
    this_month: number;
    total: number;
};

type PaymentSummary = {
    cleared: number;
    pending: number;
    credit: number;
    partial: number;
    overdue: number;
};

type Analytics = {
    loading_overview: LoadingData[];
    stock_overview: StockData[];
    deal_stats: DealStats;
    payment_summary: PaymentSummary;
};

type Props = {
    analytics: Analytics;
    filters: {
        start_date?: string;
        end_date?: string;
        days?: number;
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Analytics',
        href: '/dashboard/analytics',
    },
];

export default function DashboardAnalytics({ analytics, filters }: Props) {
    const { data, setData, get, processing } = useForm({
        start_date: filters.start_date || '',
        end_date: filters.end_date || '',
        days: filters.days || 5,
    });

    const handleFilter = () => {
        get(route('dashboard.analytics'), {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const totalPayments =
        analytics.payment_summary.cleared +
        analytics.payment_summary.pending +
        analytics.payment_summary.credit +
        analytics.payment_summary.partial;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Analytics" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                    {/* Header */}
                    <div className="flex items-center gap-4">
                        <Link href={route('dashboard.index')}>
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div className="flex-1">
                            <h1 className="text-2xl font-bold">Analytics</h1>
                            <p className="text-muted-foreground">
                                Detailed insights into your business performance
                            </p>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="rounded-lg border p-4">
                        <div className="flex items-center gap-2 mb-4">
                            <Filter className="h-4 w-4 text-muted-foreground" />
                            <h3 className="font-semibold">Filters</h3>
                        </div>
                        <div className="grid gap-4 md:grid-cols-4">
                            <div className="space-y-2">
                                <Label htmlFor="start_date">Start Date</Label>
                                <Input
                                    id="start_date"
                                    type="date"
                                    value={data.start_date}
                                    onChange={(e) => setData('start_date', e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="end_date">End Date</Label>
                                <Input
                                    id="end_date"
                                    type="date"
                                    value={data.end_date}
                                    onChange={(e) => setData('end_date', e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="days">Days (for loading overview)</Label>
                                <Input
                                    id="days"
                                    type="number"
                                    min="1"
                                    max="30"
                                    value={data.days}
                                    onChange={(e) => setData('days', parseInt(e.target.value) || 5)}
                                />
                            </div>
                            <div className="flex items-end">
                                <Button onClick={handleFilter} disabled={processing} className="w-full">
                                    <Calendar className="mr-2 h-4 w-4" />
                                    Apply Filters
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Deal Stats */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <MetricsCard
                            title="Deals Today"
                            value={analytics.deal_stats.today}
                            icon={FileText}
                            description="Deals created today"
                        />
                        <MetricsCard
                            title="This Week"
                            value={analytics.deal_stats.this_week}
                            icon={TrendingUp}
                            description="Deals this week"
                        />
                        <MetricsCard
                            title="This Month"
                            value={analytics.deal_stats.this_month}
                            icon={Package}
                            description="Deals this month"
                        />
                        <MetricsCard
                            title="Total Deals"
                            value={analytics.deal_stats.total}
                            icon={FileText}
                            description="All time deals"
                        />
                    </div>

                    {/* Payment Summary */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                        <MetricsCard
                            title="Cleared"
                            value={analytics.payment_summary.cleared}
                            icon={DollarSign}
                            description={`${totalPayments > 0 ? ((analytics.payment_summary.cleared / totalPayments) * 100).toFixed(1) : 0}% of total`}
                            className="bg-green-500/10"
                        />
                        <MetricsCard
                            title="Pending"
                            value={analytics.payment_summary.pending}
                            icon={DollarSign}
                            description={`${totalPayments > 0 ? ((analytics.payment_summary.pending / totalPayments) * 100).toFixed(1) : 0}% of total`}
                            className="bg-yellow-500/10"
                        />
                        <MetricsCard
                            title="Credit"
                            value={analytics.payment_summary.credit}
                            icon={DollarSign}
                            description={`${totalPayments > 0 ? ((analytics.payment_summary.credit / totalPayments) * 100).toFixed(1) : 0}% of total`}
                            className="bg-blue-500/10"
                        />
                        <MetricsCard
                            title="Partial"
                            value={analytics.payment_summary.partial}
                            icon={DollarSign}
                            description={`${totalPayments > 0 ? ((analytics.payment_summary.partial / totalPayments) * 100).toFixed(1) : 0}% of total`}
                            className="bg-orange-500/10"
                        />
                        <MetricsCard
                            title="Overdue"
                            value={analytics.payment_summary.overdue}
                            icon={DollarSign}
                            description={`${totalPayments > 0 ? ((analytics.payment_summary.overdue / totalPayments) * 100).toFixed(1) : 0}% of total`}
                            className="bg-red-500/10"
                        />
                    </div>

                    {/* Charts */}
                    <div className="grid gap-6 lg:grid-cols-2">
                        <LoadingChart
                            data={analytics.loading_overview}
                            title="Loading Overview"
                            description={`Last ${filters.days || 5} days`}
                        />
                        <StockOverview
                            data={analytics.stock_overview}
                            title="Stock Overview"
                            description="Current stock status by vessel"
                        />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

