import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type StockData = {
    total_quantity: number;
    sold_quantity: number;
    remaining_quantity: number;
    sold_percentage: number;
    remaining_percentage: number;
};

type Props = {
    stock: StockData;
    title?: string;
};

export default function StockChart({ stock, title = 'Stock Overview' }: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                            <p className="text-sm text-muted-foreground">Total</p>
                            <p className="text-2xl font-bold">{stock.total_quantity.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">MT</p>
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-muted-foreground">Sold</p>
                            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                                {stock.sold_quantity.toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {stock.sold_percentage.toFixed(1)}%
                            </p>
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-muted-foreground">Remaining</p>
                            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                {stock.remaining_quantity.toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {stock.remaining_percentage.toFixed(1)}%
                            </p>
                        </div>
                    </div>

                    {/* Visual Chart */}
                    <div className="space-y-2">
                        <div className="flex h-8 w-full overflow-hidden rounded-lg border">
                            {stock.sold_percentage > 0 && (
                                <div
                                    className="bg-yellow-500 transition-all"
                                    style={{ width: `${stock.sold_percentage}%` }}
                                    title={`Sold: ${stock.sold_quantity.toLocaleString()} MT`}
                                />
                            )}
                            {stock.remaining_percentage > 0 && (
                                <div
                                    className="bg-green-500 transition-all"
                                    style={{ width: `${stock.remaining_percentage}%` }}
                                    title={`Remaining: ${stock.remaining_quantity.toLocaleString()} MT`}
                                />
                            )}
                        </div>
                        <div className="flex items-center justify-center gap-4 text-xs">
                            <div className="flex items-center gap-1">
                                <div className="h-3 w-3 rounded bg-yellow-500" />
                                <span>Sold</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <div className="h-3 w-3 rounded bg-green-500" />
                                <span>Remaining</span>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

