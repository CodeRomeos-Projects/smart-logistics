import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Ship } from 'lucide-react';

type StockData = {
    vessel_id: number;
    vessel_name: string;
    total_quantity: number;
    sold_quantity: number;
    remaining_quantity: number;
};

type Props = {
    data: StockData[];
    title?: string;
    description?: string;
};

export default function StockOverview({ data, title = 'Stock Overview', description }: Props) {
    if (data.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>{title}</CardTitle>
                    {description && <CardDescription>{description}</CardDescription>}
                </CardHeader>
                <CardContent>
                    <div className="py-8 text-center text-muted-foreground">
                        <p>No stock data available</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {data.map((item) => {
                        const soldPercentage =
                            item.total_quantity > 0
                                ? (item.sold_quantity / item.total_quantity) * 100
                                : 0;
                        const remainingPercentage =
                            item.total_quantity > 0
                                ? (item.remaining_quantity / item.total_quantity) * 100
                                : 0;

                        return (
                            <div key={item.vessel_id} className="space-y-2 rounded-lg border p-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Ship className="h-4 w-4 text-muted-foreground" />
                                        <span className="font-semibold">{item.vessel_name}</span>
                                    </div>
                                    <Badge variant="outline">
                                        {soldPercentage.toFixed(1)}% Sold
                                    </Badge>
                                </div>

                                <div className="space-y-1">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Total Quantity</span>
                                        <span className="font-medium">
                                            {item.total_quantity.toLocaleString()} MT
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Sold</span>
                                        <span className="font-medium text-yellow-600 dark:text-yellow-400">
                                            {item.sold_quantity.toLocaleString()} MT
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Remaining</span>
                                        <span className="font-medium text-green-600 dark:text-green-400">
                                            {item.remaining_quantity.toLocaleString()} MT
                                        </span>
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                                    <div className="flex h-full">
                                        {soldPercentage > 0 && (
                                            <div
                                                className="bg-yellow-500 transition-all"
                                                style={{ width: `${soldPercentage}%` }}
                                                title={`Sold: ${item.sold_quantity.toLocaleString()} MT`}
                                            />
                                        )}
                                        {remainingPercentage > 0 && (
                                            <div
                                                className="bg-green-500 transition-all"
                                                style={{ width: `${remainingPercentage}%` }}
                                                title={`Remaining: ${item.remaining_quantity.toLocaleString()} MT`}
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}

