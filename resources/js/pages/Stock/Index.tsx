import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import VesselCard from '@/components/stock/vessel-card';
import LiftingChart from '@/components/stock/lifting-chart';
import AdjustLiftingForm from '@/components/stock/adjust-lifting-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import AddVesselDialog from '@/components/vessels/add-vessel-dialog';

type VesselStock = {
    vessel: {
        uuid: string;
        name: string;
        arrival_date: string | null;
    };
    total_quantity: number;
    sold_quantity: number;
    remaining_quantity: number;
    sold_percentage: number;
    remaining_percentage: number;
};

type Lifting = {
    id: number;
    vessel: {
        id: number;
        name: string;
    } | null;
    buyer_company: {
        id: number;
        name: string;
    };
    quantity_lifted: number;
    date: string;
    remarks: string | null;
};

type Props = {
    stock: {
        data: VesselStock[];
    };
    liftings: {
        data: Lifting[];
    };
    activeTab: 'stock' | 'lifting';
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Stock',
        href: '/stock',
    },
];

export default function StockIndex({ stock, liftings, activeTab }: Props) {
    const stockList = stock.data;
    const liftingsList = liftings.data;

    const handleTabChange = (value: string) => {
        router.get(route('stock.index'), { tab: value }, { preserveState: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Stock Management" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">Stock Management</h1>
                            <p className="text-muted-foreground">
                                Track and manage your stock quantities and lifting records
                            </p>
                        </div>
                        <AddVesselDialog />
                    </div>

                    {/* Tabs */}
                    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
                        <TabsList>
                            <TabsTrigger value="stock">Stock</TabsTrigger>
                            <TabsTrigger value="lifting">Lifting</TabsTrigger>
                        </TabsList>

                        {/* Stock Tab */}
                        <TabsContent value="stock" className="space-y-6">
                            {stockList.length === 0 ? (
                                <div className="border-sidebar-border/70 dark:border-sidebar-border rounded-xl border p-8 text-center">
                                    <p className="text-muted-foreground">No stock records yet.</p>
                                </div>
                            ) : (
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {stockList.map((item) => (
                                        <VesselCard key={item.vessel.uuid} stock={item} />
                                    ))}
                                </div>
                            )}
                        </TabsContent>

                        {/* Lifting Tab */}
                        <TabsContent value="lifting" className="space-y-6">
                            <div className="grid gap-6 lg:grid-cols-2">
                                <div>
                                    <div className="mb-4 flex items-center justify-between">
                                        <h2 className="text-lg font-semibold">Record New Lifting</h2>
                                    </div>
                                    <AdjustLiftingForm />
                                </div>
                                <div>
                                    <LiftingChart liftings={liftingsList} />
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </AppLayout>
    );
}

