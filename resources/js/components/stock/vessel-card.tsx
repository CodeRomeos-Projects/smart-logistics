import { Link } from '@inertiajs/react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Ship, Calendar, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

type VesselStock = {
    id: number;
    vessel: {
        id: number;
        name: string;
        arrival_date: string | null;
    };
    total_quantity: number;
    sold_quantity: number;
    remaining_quantity: number;
    sold_percentage: number;
    remaining_percentage: number;
};

type Props = {
    stock: VesselStock;
};

export default function VesselCard({ stock }: Props) {
    const progressColor =
        stock.sold_percentage >= 80
            ? 'bg-green-500'
            : stock.sold_percentage >= 50
              ? 'bg-yellow-500'
              : 'bg-blue-500';

    return (
        <Link href={route('stock.vessels.show', stock.vessel.id)}>
            <Card className="p-4 transition-colors hover:bg-accent/50">
                <div className="space-y-4">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                            <Ship className="h-5 w-5 text-muted-foreground" />
                            <div>
                                <h3 className="font-semibold">{stock.vessel.name}</h3>
                                {stock.vessel.arrival_date && (
                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Calendar className="h-3 w-3" />
                                        <span>
                                            {format(new Date(stock.vessel.arrival_date), 'MMM dd, yyyy')}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <Badge variant="outline">{stock.sold_percentage.toFixed(1)}% Sold</Badge>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Total Quantity</span>
                            <span className="font-semibold">{stock.total_quantity.toLocaleString()} MT</span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Sold</span>
                            <span className="font-medium">{stock.sold_quantity.toLocaleString()} MT</span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Remaining</span>
                            <span className="font-medium text-green-600 dark:text-green-400">
                                {stock.remaining_quantity.toLocaleString()} MT
                            </span>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Stock Progress</span>
                            <div className="flex items-center gap-1">
                                <TrendingUp className="h-3 w-3" />
                                <span>{stock.sold_percentage.toFixed(1)}%</span>
                            </div>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                            <div
                                className={`h-full ${progressColor} transition-all`}
                                style={{ width: `${stock.sold_percentage}%` }}
                            />
                        </div>
                    </div>
                </div>
            </Card>
        </Link>
    );
}

