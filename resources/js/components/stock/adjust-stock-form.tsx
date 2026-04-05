import { useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import CompanyUserSearch from '@/components/deals/company-user-search';
import { Plus, X } from 'lucide-react';

type Vessel = {
    uuid: string;
    name: string;
};

type Props = {
    vessel: Vessel;
    currentStock?: {
        total_quantity: number;
        sold_quantity: number;
    };
};

type Transaction = {
    transaction_type: 'purchase' | 'sale';
    party_company_uuid: string | null;
    quantity: string;
    rate_per_mt: string;
    date: string;
};

export default function AdjustStockForm({ vessel, currentStock }: Props) {
    const [showTransaction, setShowTransaction] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        vessel_uuid: vessel.uuid,
        total_quantity: currentStock?.total_quantity.toString() || '0',
        sold_quantity: currentStock?.sold_quantity.toString() || '0',
        transaction: null as Transaction | null,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('stock.adjust'), {
            onSuccess: () => {
                reset();
                setShowTransaction(false);
            },
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Adjust Stock</CardTitle>
                <CardDescription>Update stock quantities for {vessel.name}</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="total_quantity">Total Quantity (MT) *</Label>
                            <Input
                                id="total_quantity"
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.total_quantity}
                                onChange={(e) => setData('total_quantity', e.target.value)}
                                required
                                aria-invalid={errors.total_quantity ? 'true' : 'false'}
                            />
                            {errors.total_quantity && (
                                <p className="text-sm text-destructive">{errors.total_quantity}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="sold_quantity">Sold Quantity (MT)</Label>
                            <Input
                                id="sold_quantity"
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.sold_quantity}
                                onChange={(e) => setData('sold_quantity', e.target.value)}
                                aria-invalid={errors.sold_quantity ? 'true' : 'false'}
                            />
                            {errors.sold_quantity && (
                                <p className="text-sm text-destructive">{errors.sold_quantity}</p>
                            )}
                        </div>
                    </div>

                    {/* Transaction Section */}
                    <div className="space-y-4 rounded-lg border p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold">Add Transaction (Optional)</h3>
                                <p className="text-sm text-muted-foreground">
                                    Record a purchase or sale transaction
                                </p>
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setShowTransaction(!showTransaction);
                                    if (!showTransaction) {
                                        setData('transaction', {
                                            transaction_type: 'purchase',
                                            party_company_uuid: null,
                                            quantity: '',
                                            rate_per_mt: '',
                                            date: new Date().toISOString().split('T')[0],
                                        });
                                    } else {
                                        setData('transaction', null);
                                    }
                                }}
                            >
                                {showTransaction ? (
                                    <>
                                        <X className="mr-2 h-4 w-4" />
                                        Hide
                                    </>
                                ) : (
                                    <>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Add Transaction
                                    </>
                                )}
                            </Button>
                        </div>

                        {showTransaction && data.transaction && (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="transaction_type">Transaction Type *</Label>
                                    <Select
                                        value={data.transaction.transaction_type}
                                        onValueChange={(value) =>
                                            setData('transaction', {
                                                ...data.transaction!,
                                                transaction_type: value as 'purchase' | 'sale',
                                            })
                                        }
                                    >
                                        <SelectTrigger id="transaction_type">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="purchase">Purchase</SelectItem>
                                            <SelectItem value="sale">Sale</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors['transaction.transaction_type'] && (
                                        <p className="text-sm text-destructive">
                                            {errors['transaction.transaction_type']}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="party_company">
                                        {data.transaction.transaction_type === 'purchase'
                                            ? 'Supplier'
                                            : 'Buyer'}{' '}
                                        Company *
                                    </Label>
                                    <CompanyUserSearch
                                        value=""
                                        selectedCompanyUuid={data.transaction.party_company_uuid}
                                        onSelect={(companyUuid) =>
                                            setData('transaction', {
                                                ...data.transaction!,
                                                party_company_uuid: companyUuid,
                                            })
                                        }
                                        placeholder={`Search ${data.transaction.transaction_type === 'purchase' ? 'supplier' : 'buyer'} company...`}
                                        error={errors['transaction.party_company_uuid']}
                                    />
                                    {errors['transaction.party_company_uuid'] && (
                                        <p className="text-sm text-destructive">
                                            {errors['transaction.party_company_uuid']}
                                        </p>
                                    )}
                                </div>

                                <div className="grid gap-4 md:grid-cols-3">
                                    <div className="space-y-2">
                                        <Label htmlFor="transaction_quantity">Quantity (MT) *</Label>
                                        <Input
                                            id="transaction_quantity"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data.transaction.quantity}
                                            onChange={(e) =>
                                                setData('transaction', {
                                                    ...data.transaction!,
                                                    quantity: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                        {errors['transaction.quantity'] && (
                                            <p className="text-sm text-destructive">
                                                {errors['transaction.quantity']}
                                            </p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="rate_per_mt">Rate per MT</Label>
                                        <Input
                                            id="rate_per_mt"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data.transaction.rate_per_mt}
                                            onChange={(e) =>
                                                setData('transaction', {
                                                    ...data.transaction!,
                                                    rate_per_mt: e.target.value,
                                                })
                                            }
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="transaction_date">Date *</Label>
                                        <Input
                                            id="transaction_date"
                                            type="date"
                                            value={data.transaction.date}
                                            onChange={(e) =>
                                                setData('transaction', {
                                                    ...data.transaction!,
                                                    date: e.target.value,
                                                })
                                            }
                                            required
                                        />
                                        {errors['transaction.date'] && (
                                            <p className="text-sm text-destructive">
                                                {errors['transaction.date']}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-2">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Updating...' : 'Update Stock'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}

