import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowLeft, Calendar, Database, Filter, Sparkles, Zap } from 'lucide-react';
import MetricsCard from '@/components/dashboard/metrics-card';
import LoadingChart from '@/components/dashboard/loading-chart';
import StockOverview from '@/components/dashboard/stock-overview';
import { TrendingUp, Package, DollarSign, FileText } from 'lucide-react';
import { format } from 'date-fns';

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

type ReportMeta = {
    source: string;
    computed_at: string;
    persisted?: boolean;
    note?: string;
};

type Props = {
    analytics: Analytics;
    reportMeta: ReportMeta;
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

export default function DashboardAnalytics({ analytics, reportMeta, filters }: Props) {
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

    const computedLabel = format(new Date(reportMeta.computed_at), 'MMM d, yyyy HH:mm');
    const isLive = reportMeta.source === 'live';
    const isDb = reportMeta.source === 'database';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Analytics" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 md:p-6">
                <div className="mx-auto w-full max-w-6xl space-y-8">
                    {/* Hero */}
                    <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-muted/40 p-6 shadow-sm md:p-8">
                        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
                        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex items-start gap-3">
                                <Link href={route('dashboard.index')}>
                                    <Button variant="ghost" size="icon" className="shrink-0">
                                        <ArrowLeft className="h-4 w-4" />
                                    </Button>
                                </Link>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="h-5 w-5 text-primary" />
                                        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                                            Analytics & reports
                                        </h1>
                                    </div>
                                    <p className="mt-1 max-w-xl text-muted-foreground">
                                        Track deals, payments, loading activity, and stock — with reports
                                        stored for instant access.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Alert
                        className={
                            isLive
                                ? 'border-amber-500/30 bg-amber-500/5'
                                : 'border-primary/20 bg-card/80'
                        }
                    >
                        {isDb ? (
                            <Database className="h-4 w-4 text-primary" />
                        ) : isLive ? (
                            <Zap className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                        ) : (
                            <Sparkles className="h-4 w-4" />
                        )}
                        <AlertTitle className="font-semibold">
                            {isDb
                                ? 'Report from database'
                                : isLive
                                  ? 'Live calculation'
                                  : 'Report ready'}
                        </AlertTitle>
                        <AlertDescription className="text-muted-foreground">
                            Last updated <span className="font-medium text-foreground">{computedLabel}</span>
                            {reportMeta.note && (
                                <>
                                    {' '}
                                    — {reportMeta.note}
                                </>
                            )}
                        </AlertDescription>
                    </Alert>

                    {/* Filters */}
                    <div className="rounded-2xl border bg-card p-4 shadow-sm md:p-6">
                        <div className="mb-4 flex items-center gap-2">
                            <Filter className="h-4 w-4 text-muted-foreground" />
                            <h3 className="font-semibold">Filters</h3>
                        </div>
                        <div className="grid gap-4 md:grid-cols-4">
                            <div className="space-y-2">
                                <Label htmlFor="start_date">Start date</Label>
                                <Input
                                    id="start_date"
                                    type="date"
                                    value={data.start_date}
                                    onChange={(e) => setData('start_date', e.target.value)}
                                    className="bg-background"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="end_date">End date</Label>
                                <Input
                                    id="end_date"
                                    type="date"
                                    value={data.end_date}
                                    onChange={(e) => setData('end_date', e.target.value)}
                                    className="bg-background"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="days">Loading chart (days)</Label>
                                <Input
                                    id="days"
                                    type="number"
                                    min={1}
                                    max={90}
                                    value={data.days}
                                    onChange={(e) => setData('days', parseInt(e.target.value, 10) || 5)}
                                    className="bg-background"
                                />
                            </div>
                            <div className="flex items-end">
                                <Button
                                    onClick={handleFilter}
                                    disabled={processing}
                                    className="w-full"
                                >
                                    <Calendar className="mr-2 h-4 w-4" />
                                    Apply
                                </Button>
                            </div>
                        </div>
                        <p className="mt-3 text-xs text-muted-foreground">
                            Clear start/end dates to use saved snapshots for the selected day window.
                            Custom ranges run live.
                        </p>
                    </div>

                    {/* Deal Stats */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <MetricsCard
                            title="Deals today"
                            value={analytics.deal_stats.today}
                            icon={FileText}
                            description="Created today"
                        />
                        <MetricsCard
                            title="This week"
                            value={analytics.deal_stats.this_week}
                            icon={TrendingUp}
                            description="This week"
                        />
                        <MetricsCard
                            title="This month"
                            value={analytics.deal_stats.this_month}
                            icon={Package}
                            description="This month"
                        />
                        <MetricsCard
                            title="Total deals"
                            value={analytics.deal_stats.total}
                            icon={FileText}
                            description="All time"
                        />
                    </div>

                    {/* Payment Summary */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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
                            title="Loading overview"
                            description={`Last ${filters.days || 5} days`}
                        />
                        <StockOverview
                            data={analytics.stock_overview}
                            title="Stock overview"
                            description="Current stock by vessel"
                        />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
