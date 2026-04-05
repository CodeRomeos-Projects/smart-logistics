import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import DealCard from '@/components/deals/deal-card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

type Deal = {
    id: number;
    truck_number: string;
    vessel: {
        id: number;
        name: string;
    };
    buyer_company: {
        id: number;
        name: string;
    } | null;
    seller_company: {
        id: number;
        name: string;
    } | null;
    confirmation_status: 'confirmed' | 'pending' | 'hold';
    sharing_status: 'shared' | 'pending' | 'cancelled';
    created_at: string;
};

type Props = {
    deals: {
        data: Deal[];
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Deals',
        href: '/deals',
    },
];

export default function DealsIndex({ deals }: Props) {
    const dealsList = deals.data;
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Deals" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-4xl space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">Deals</h1>
                            <p className="text-muted-foreground">Manage your deals and transactions</p>
                        </div>
                        <Link href={route('deals.create')}>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                Create Deal
                            </Button>
                        </Link>
                    </div>

                    {/* Deals List */}
                    <div className="space-y-4">
                        {dealsList.length === 0 ? (
                            <div className="border-sidebar-border/70 dark:border-sidebar-border rounded-xl border p-8 text-center">
                                <p className="text-muted-foreground mb-4">No deals yet.</p>
                                <Link href={route('deals.create')}>
                                    <Button>Create Your First Deal</Button>
                                </Link>
                            </div>
                        ) : (
                            dealsList.map((deal) => <DealCard key={deal.uuid} deal={deal} />)
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

