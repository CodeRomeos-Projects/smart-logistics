import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';
import DealForm from '@/components/deals/deal-form';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Deals',
        href: '/deals',
    },
    {
        title: 'Create',
        href: '/deals/create',
    },
];

type Props = {
    user_type?: string;
};

export default function DealsCreate({ user_type }: Props) {
    const isTrader = user_type === 'trader';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Deal" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="mx-auto w-full max-w-2xl space-y-6">
                    {/* Header */}
                    <div className="flex items-center gap-4">
                        <Link href={route('deals.index')}>
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold">Create New Deal</h1>
                            <p className="text-muted-foreground">Enter the details for your new deal</p>
                        </div>
                    </div>

                    {/* Deal Form */}
                    <DealForm isTrader={isTrader} />
                </div>
            </div>
        </AppLayout>
    );
}

