import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Package } from 'lucide-react';
import { format } from 'date-fns';

type Lifting = {
    id: number;
    vessel: {
        uuid: string;
        name: string;
    } | null;
    buyer_company: {
        uuid: string;
        name: string;
    };
    quantity_lifted: number;
    date: string;
    remarks: string | null;
};

type Props = {
    liftings: Lifting[];
    title?: string;
};

export default function LiftingChart({ liftings, title = 'Lifting Records' }: Props) {
    const totalLifted = liftings.reduce((sum, lifting) => sum + lifting.quantity_lifted, 0);

    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="h-4 w-4" />
                    <span>Total Lifted: {totalLifted.toLocaleString()} MT</span>
                </div>
            </CardHeader>
            <CardContent>
                {liftings.length === 0 ? (
                    <div className="py-8 text-center text-muted-foreground">
                        <p>No lifting records yet.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {liftings.map((lifting) => (
                            <div
                                key={lifting.id}
                                className="flex items-center justify-between rounded-lg border p-4"
                            >
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold">
                                            {lifting.quantity_lifted.toLocaleString()} MT
                                        </span>
                                        <Badge variant="outline">Lifted</Badge>
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        <p>Buyer: {lifting.buyer_company.name}</p>
                                        {lifting.vessel && <p>Vessel: {lifting.vessel.name}</p>}
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            <span>{format(new Date(lifting.date), 'MMM dd, yyyy')}</span>
                                        </div>
                                        {lifting.remarks && (
                                            <p className="mt-1 italic">{lifting.remarks}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

