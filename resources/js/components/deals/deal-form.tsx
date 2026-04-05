import { useForm } from '@inertiajs/react';
import { FormEventHandler, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import VesselSearch from './vessel-search';
import CompanyUserSearch from './company-user-search';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

type Props = {
    isTrader?: boolean;
    onSubmit?: () => void;
};

export default function DealForm({ isTrader = false, onSubmit }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        truck_number: '',
        vessel_name: '',
        seller_id: null as number | null,
        seller_company_uuid: null as string | null,
        buyer_id: null as number | null,
        buyer_company_uuid: null as string | null,
        remarks: '',
    });

    const handleVesselSelect = useCallback((vessel: { uuid: string; name: string } | null) => {
        if (vessel) {
            setData('vessel_name', vessel.name);
        } else {
            setData('vessel_name', '');
        }
    }, [setData]);

    const handleSellerCompanySelect = useCallback((companyUuid: string | null, _companyName: string) => {
        setData('seller_company_uuid', companyUuid);
    }, [setData]);

    const handleBuyerCompanySelect = useCallback((companyUuid: string | null, _companyName: string) => {
        setData('buyer_company_uuid', companyUuid);
    }, [setData]);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('deals.store'), {
            onSuccess: () => {
                reset();
                onSubmit?.();
            },
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Create New Deal</CardTitle>
                <CardDescription>Enter the details for the new deal</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="truck_number">Truck Number *</Label>
                        <Input
                            id="truck_number"
                            value={data.truck_number}
                            onChange={(e) => setData('truck_number', e.target.value)}
                            placeholder="Enter truck number"
                            required
                            aria-invalid={errors.truck_number ? 'true' : 'false'}
                        />
                        {errors.truck_number && (
                            <p className="text-sm text-destructive">{errors.truck_number}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="vessel_name">Vessel *</Label>
                        <VesselSearch
                            value={data.vessel_name}
                            onSelect={handleVesselSelect}
                            error={errors.vessel_name}
                        />
                        {errors.vessel_name && (
                            <p className="text-sm text-destructive">{errors.vessel_name}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="seller_company">Seller Company *</Label>
                        <CompanyUserSearch
                            value=""
                            selectedCompanyUuid={data.seller_company_uuid}
                            onSelect={(companyUuid) => {
                                setData('seller_company_uuid', companyUuid);
                            }}
                            placeholder="Search seller company..."
                            error={errors.seller_company_uuid}
                        />
                        {/* {errors.seller_company_id && (
                            <p className="text-sm text-destructive">{errors.seller_company_id}</p>
                        )} */}
                    </div>

                    {isTrader && (
                        <div className="space-y-2">
                            <Label htmlFor="buyer_company">Buyer Company (Optional)</Label>
                            <CompanyUserSearch
                                value=""
                                selectedCompanyUuid={data.buyer_company_uuid}
                                onSelect={(companyUuid) => {
                                    setData('buyer_company_uuid', companyUuid);
                                }}
                                placeholder="Search buyer company..."
                                error={errors.buyer_company_uuid}
                            />
                            {errors.buyer_company_uuid && (
                                <p className="text-sm text-destructive">{errors.buyer_company_uuid}</p>
                            )}
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="remarks">Remarks</Label>
                        <Textarea
                            id="remarks"
                            value={data.remarks}
                            onChange={(e) => setData('remarks', e.target.value)}
                            placeholder="Enter any additional remarks..."
                            rows={3}
                            aria-invalid={errors.remarks ? 'true' : 'false'}
                        />
                        {errors.remarks && (
                            <p className="text-sm text-destructive">{errors.remarks}</p>
                        )}
                    </div>

                    <div className="flex justify-end gap-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Creating...' : 'Create Deal'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

