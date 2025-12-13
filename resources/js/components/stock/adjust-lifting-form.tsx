import { useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import CompanyUserSearch from '@/components/deals/company-user-search';
import VesselSearch from '@/components/deals/vessel-search';

type Props = {
    vesselId?: number;
    vesselName?: string;
};

export default function AdjustLiftingForm({ vesselId, vesselName }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        vessel_id: vesselId || null as number | null,
        vessel_name: vesselName || '',
        buyer_company_id: null as number | null,
        quantity_lifted: '',
        date: new Date().toISOString().split('T')[0],
        remarks: '',
    });

    const handleVesselSelect = (vessel: { id: number; name: string } | null) => {
        if (vessel) {
            setData('vessel_id', vessel.id);
            setData('vessel_name', vessel.name);
        } else {
            setData('vessel_id', null);
            setData('vessel_name', '');
        }
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('stock.lifting.adjust'), {
            onSuccess: () => {
                reset();
            },
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Record Lifting</CardTitle>
                <CardDescription>Record quantity lifted by buyer company</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    {!vesselId && (
                        <div className="space-y-2">
                            <Label htmlFor="vessel">Vessel *</Label>
                            <VesselSearch
                                value={data.vessel_name}
                                onSelect={handleVesselSelect}
                                error={errors.vessel_id}
                            />
                            {errors.vessel_id && (
                                <p className="text-sm text-destructive">{errors.vessel_id}</p>
                            )}
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="buyer_company">Buyer Company *</Label>
                        <CompanyUserSearch
                            value=""
                            selectedCompanyId={data.buyer_company_id}
                            onSelect={(companyId) => setData('buyer_company_id', companyId)}
                            placeholder="Search buyer company..."
                            error={errors.buyer_company_id}
                        />
                        {errors.buyer_company_id && (
                            <p className="text-sm text-destructive">{errors.buyer_company_id}</p>
                        )}
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="quantity_lifted">Quantity Lifted (MT) *</Label>
                            <Input
                                id="quantity_lifted"
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.quantity_lifted}
                                onChange={(e) => setData('quantity_lifted', e.target.value)}
                                required
                                aria-invalid={errors.quantity_lifted ? 'true' : 'false'}
                            />
                            {errors.quantity_lifted && (
                                <p className="text-sm text-destructive">{errors.quantity_lifted}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="date">Date *</Label>
                            <Input
                                id="date"
                                type="date"
                                value={data.date}
                                onChange={(e) => setData('date', e.target.value)}
                                required
                                aria-invalid={errors.date ? 'true' : 'false'}
                            />
                            {errors.date && (
                                <p className="text-sm text-destructive">{errors.date}</p>
                            )}
                        </div>
                    </div>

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
                            {processing ? 'Recording...' : 'Record Lifting'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

