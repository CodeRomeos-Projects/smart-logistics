import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { format } from 'date-fns';

type LoadingData = {
    date: string;
    loaded: number;
    cancelled: number;
    total: number;
};

type Props = {
    data: LoadingData[];
    title?: string;
    description?: string;
};

export default function LoadingChart({ data, title = 'Loading Overview', description }: Props) {
    if (data.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>{title}</CardTitle>
                    {description && <CardDescription>{description}</CardDescription>}
                </CardHeader>
                <CardContent>
                    <div className="py-8 text-center text-muted-foreground">
                        <p>No loading data available</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    const maxValue = Math.max(...data.map((d) => d.total), 1);

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                {description && <CardDescription>{description}</CardDescription>}
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {/* Chart */}
                    <div className="space-y-2">
                        {data.map((item) => {
                            const loadedPercentage = (item.loaded / maxValue) * 100;
                            const cancelledPercentage = (item.cancelled / maxValue) * 100;
                            const totalPercentage = (item.total / maxValue) * 100;

                            return (
                                <div key={item.date} className="space-y-1">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium">
                                            {format(new Date(item.date), 'MMM dd, yyyy')}
                                        </span>
                                        <span className="text-muted-foreground">
                                            Total: {item.total} | Loaded: {item.loaded} | Cancelled: {item.cancelled}
                                        </span>
                                    </div>
                                    <div className="relative h-8 w-full overflow-hidden rounded-lg border bg-muted">
                                        <div className="absolute inset-0 flex">
                                            {item.loaded > 0 && (
                                                <div
                                                    className="bg-green-500 transition-all"
                                                    style={{ width: `${loadedPercentage}%` }}
                                                    title={`Loaded: ${item.loaded}`}
                                                />
                                            )}
                                            {item.cancelled > 0 && (
                                                <div
                                                    className="bg-red-500 transition-all"
                                                    style={{ width: `${cancelledPercentage}%` }}
                                                    title={`Cancelled: ${item.cancelled}`}
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Legend */}
                    <div className="flex items-center justify-center gap-4 pt-2 text-xs">
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded bg-green-500" />
                            <span>Loaded</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded bg-red-500" />
                            <span>Cancelled</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

