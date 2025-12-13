import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart3, TrendingUp, Package, DollarSign } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function DashboardIndex() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                    {/* Header */}
                    <div>
                        <h1 className="text-2xl font-bold">Dashboard</h1>
                        <p className="text-muted-foreground">Overview of your business activities</p>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <Link href={route('deals.index')}>
                            <Card className="cursor-pointer transition-colors hover:bg-accent/50">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Deals</CardTitle>
                                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">View Deals</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Manage your deals and transactions
                                    </p>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link href={route('stock.index')}>
                            <Card className="cursor-pointer transition-colors hover:bg-accent/50">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Stock</CardTitle>
                                    <Package className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">View Stock</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Track stock and lifting records
                                    </p>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link href={route('payments.index')}>
                            <Card className="cursor-pointer transition-colors hover:bg-accent/50">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Payments</CardTitle>
                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">View Payments</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Manage payment status
                                    </p>
                                </CardContent>
                            </Card>
                        </Link>

                        <Link href="/dashboard/analytics">
                            <Card className="cursor-pointer transition-colors hover:bg-accent/50">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Analytics</CardTitle>
                                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">View Analytics</div>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Detailed insights and reports
                                    </p>
                                </CardContent>
                            </Card>
                        </Link>
                    </div>

                    {/* Welcome Message */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Welcome to Smart Logistics</CardTitle>
                            <CardDescription>
                                Your comprehensive logistics management platform
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <p className="text-sm text-muted-foreground">
                                    Get started by exploring the different sections:
                                </p>
                                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-4">
                                    <li>Create and manage deals</li>
                                    <li>Track stock and lifting records</li>
                                    <li>Monitor payments and transactions</li>
                                    <li>View detailed analytics and insights</li>
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}

