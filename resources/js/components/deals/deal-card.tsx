import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Truck, Ship, Calendar, User } from 'lucide-react';
import { format } from 'date-fns';

type Deal = {
    uuid: string;
    truck_number: string;
    vessel: {
        uuid: string;
        name: string;
    };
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
    created_at: string;
};

type Props = {
    deal: Deal;
};

const statusColors = {
    confirmed: 'bg-green-500/10 text-green-700 dark:text-green-400',
    pending: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
    hold: 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
    shared: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
    cancelled: 'bg-red-500/10 text-red-700 dark:text-red-400',
};

export default function DealCard({ deal }: Props) {
    return (
        <Link href={route('deals.show', deal.uuid)}>
            <Card className="p-4 transition-colors hover:bg-accent/50">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                            <Truck className="h-4 w-4 text-muted-foreground" />
                            <span className="font-semibold">{deal.truck_number}</span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Ship className="h-4 w-4" />
                            <span>{deal.vessel.name}</span>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm">
                            {deal.seller_company && (
                                <div className="flex items-center gap-1">
                                    <User className="h-3 w-3 text-muted-foreground" />
                                    <span className="text-muted-foreground">Seller:</span>
                                    <span className="font-medium">{deal.seller_company.name}</span>
                                </div>
                            )}
                            {deal.buyer_company && (
                                <div className="flex items-center gap-1">
                                    <User className="h-3 w-3 text-muted-foreground" />
                                    <span className="text-muted-foreground">Buyer:</span>
                                    <span className="font-medium">{deal.buyer_company.name}</span>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>{format(new Date(deal.created_at), 'MMM dd, yyyy')}</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <Badge
                            className={statusColors[deal.confirmation_status]}
                            variant="outline"
                        >
                            {deal.confirmation_status}
                        </Badge>
                        {deal.sharing_status === 'cancelled' && (
                            <Badge
                                className={statusColors.cancelled}
                                variant="outline"
                            >
                                Cancelled
                            </Badge>
                        )}
                    </div>
                </div>
            </Card>
        </Link>
    );
}

