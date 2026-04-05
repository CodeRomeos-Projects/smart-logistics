import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, ArrowRight, Link2 } from 'lucide-react';
import { getCsrfToken } from '@/lib/csrf';

type ChainStep = {
    position: number;
    company: { uuid: string; name: string } | null;
    buyer_company: { uuid: string; name: string } | null;
    seller_company: { uuid: string; name: string } | null;
    visible_to_buyer: boolean;
    visible_to_seller: boolean;
};

type ChainPayload = {
    deal_uuid: string;
    truck_number: string;
    vessel: { uuid: string; name: string };
    steps: ChainStep[];
};

type Props = {
    dealUuid: string;
};

export default function DealChainVisualization({ dealUuid }: Props) {
    const [chain, setChain] = useState<ChainPayload | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchChain = async () => {
            try {
                setLoading(true);
                const response = await fetch(route('deals.chain', dealUuid), {
                    headers: {
                        Accept: 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                        'X-CSRF-TOKEN': getCsrfToken(),
                    },
                });
                if (response.status === 403) {
                    setError('You do not have access to this chain');
                    setChain(null);
                    return;
                }
                if (!response.ok) {
                    throw new Error('Request failed');
                }
                const data = (await response.json()) as ChainPayload;
                setChain(data);
            } catch (err) {
                setError('Failed to load deal chain');
                console.error('Error fetching deal chain:', err);
            } finally {
                setLoading(false);
            }
        };

        void fetchChain();
    }, [dealUuid]);

    if (loading) {
        return (
            <Card>
                <CardContent className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </CardContent>
            </Card>
        );
    }

    if (error || !chain || !chain.steps?.length) {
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
                <CardTitle className="flex items-center gap-2">
                    <Link2 className="h-5 w-5" />
                    Deal chain
                </CardTitle>
                <CardDescription>
                    {chain.truck_number} · {chain.vessel.name} — visibility across parties
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="-mx-1 flex gap-2 overflow-x-auto pb-2 md:mx-0 md:flex-wrap md:overflow-visible">
                    {chain.steps.map((step, index) => (
                        <div key={`${step.position}-${index}`} className="flex min-w-[220px] items-stretch gap-2">
                            <div className="flex flex-1 flex-col rounded-lg border bg-card p-4 shadow-sm">
                                <div className="mb-2 flex items-center justify-between gap-2">
                                    <span className="text-xs font-medium text-muted-foreground">
                                        Step {step.position}
                                    </span>
                                    <div className="flex gap-1">
                                        {step.visible_to_buyer && (
                                            <Badge variant="secondary" className="text-[10px]">
                                                Buyer view
                                            </Badge>
                                        )}
                                        {step.visible_to_seller && (
                                            <Badge variant="outline" className="text-[10px]">
                                                Seller view
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                                {step.company && (
                                    <p className="text-sm font-semibold leading-tight">{step.company.name}</p>
                                )}
                                <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                                    {step.buyer_company && (
                                        <p>
                                            <span className="font-medium text-foreground">Buyer: </span>
                                            {step.buyer_company.name}
                                        </p>
                                    )}
                                    {step.seller_company && (
                                        <p>
                                            <span className="font-medium text-foreground">Seller: </span>
                                            {step.seller_company.name}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {index < chain.steps.length - 1 && (
                                <div className="hidden shrink-0 items-center md:flex">
                                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
