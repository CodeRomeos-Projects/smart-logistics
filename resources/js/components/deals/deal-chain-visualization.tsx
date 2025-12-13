import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

type DealChainItem = {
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
    created_at: string;
};

type Props = {
    dealId: number;
};

export default function DealChainVisualization({ dealId }: Props) {
    const [chain, setChain] = useState<DealChainItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchChain = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/deals/${dealId}/chain`);
                const data = await response.json();
                setChain(data.chain);
            } catch (err) {
                setError('Failed to load deal chain');
                console.error('Error fetching deal chain:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchChain();
    }, [dealId]);

    if (loading) {
        return (
            <Card>
                <CardContent className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </CardContent>
            </Card>
        );
    }

    if (error || !chain) {
        return (
            <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                    {error || 'No chain data available'}
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Deal Chain</CardTitle>
                <CardDescription>View the complete deal chain</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="flex items-center gap-4 rounded-lg border p-4">
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold">{chain.truck_number}</span>
                                <Badge variant="outline">{chain.confirmation_status}</Badge>
                            </div>
                            <div className="mt-2 text-sm text-muted-foreground">
                                <div>Vessel: {chain.vessel.name}</div>
                                {chain.seller_company && (
                                    <div>Seller: {chain.seller_company.name}</div>
                                )}
                                {chain.buyer_company && (
                                    <div>Buyer: {chain.buyer_company.name}</div>
                                )}
                                <div className="mt-1">
                                    {format(new Date(chain.created_at), 'MMM dd, yyyy HH:mm')}
                                </div>
                            </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

