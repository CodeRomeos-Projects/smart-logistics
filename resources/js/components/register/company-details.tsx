import React from 'react';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type CompanyCategory = {
    id: number;
    name: string;
    description: string;
};

type CompanyDetailsForm = {
    company_name: string;
    gst_number?: string;
    address: string;
    country_id: number;
    state_id: number;
    city_id: number;
    postal_code: string;
    company_phone: string;
    company_email: string;
    website?: string;
    company_category_id: number;
};

type Props = {
    categories: CompanyCategory[];
    data: CompanyDetailsForm;
    setData: (key: keyof CompanyDetailsForm, value: string | number) => void;
    errors: Partial<Record<keyof CompanyDetailsForm, string>>;
};

function CompanyDetails({ categories, data, setData, errors }: Props) {
    return (
        <div className="space-y-4">
            <div>
                <Label htmlFor="company_name">Company Name</Label>
                <Input
                    id="company_name"
                    type="text"
                    value={data.company_name}
                    onChange={(e) => setData('company_name', e.target.value)}
                    required
                    className={errors.company_name ? 'border-red-500' : ''}
                />
                {errors.company_name && <p className="text-sm text-red-500">{errors.company_name}</p>}
            </div>

            <div>
                <Label htmlFor="gst_number">GST Number (Optional)</Label>
                <Input
                    id="gst_number"
                    type="text"
                    value={data.gst_number}
                    onChange={(e) => setData('gst_number', e.target.value)}
                    className={errors.gst_number ? 'border-red-500' : ''}
                />
                {errors.gst_number && <p className="text-sm text-red-500">{errors.gst_number}</p>}
            </div>

            <div>
                <Label htmlFor="address">Address</Label>
                <Input
                    id="address"
                    type="text"
                    value={data.address}
                    onChange={(e) => setData('address', e.target.value)}
                    required
                    className={errors.address ? 'border-red-500' : ''}
                />
                {errors.address && <p className="text-sm text-red-500">{errors.address}</p>}
            </div>

            <div>
                <Label htmlFor="postal_code">Postal Code</Label>
                <Input
                    id="postal_code"
                    type="text"
                    value={data.postal_code}
                    onChange={(e) => setData('postal_code', e.target.value)}
                    required
                    className={errors.postal_code ? 'border-red-500' : ''}
                />
                {errors.postal_code && <p className="text-sm text-red-500">{errors.postal_code}</p>}
            </div>

            <div>
                <Label htmlFor="company_phone">Company Phone</Label>
                <Input
                    id="company_phone"
                    type="tel"
                    value={data.company_phone}
                    onChange={(e) => setData('company_phone', e.target.value)}
                    required
                    className={errors.company_phone ? 'border-red-500' : ''}
                />
                {errors.company_phone && <p className="text-sm text-red-500">{errors.company_phone}</p>}
            </div>

            <div>
                <Label htmlFor="company_email">Company Email</Label>
                <Input
                    id="company_email"
                    type="email"
                    value={data.company_email}
                    onChange={(e) => setData('company_email', e.target.value)}
                    required
                    className={errors.company_email ? 'border-red-500' : ''}
                />
                {errors.company_email && <p className="text-sm text-red-500">{errors.company_email}</p>}
            </div>

            <div>
                <Label htmlFor="website">Website (Optional)</Label>
                <Input
                    id="website"
                    type="url"
                    value={data.website}
                    onChange={(e) => setData('website', e.target.value)}
                    className={errors.website ? 'border-red-500' : ''}
                />
                {errors.website && <p className="text-sm text-red-500">{errors.website}</p>}
            </div>

            <div>
                <Label htmlFor="company_category_id">Company Category</Label>
                <Select
                    value={data.company_category_id > 0 ? data.company_category_id.toString() : ''}
                    onValueChange={(value) => {
                        const numValue = Number(value);
                        if (!isNaN(numValue) && numValue > 0) {
                            setData('company_category_id', numValue);
                        }
                    }}
                >
                    <SelectTrigger id="company_category_id" className={errors.company_category_id ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        {(categories || []).map((category) => (
                            <SelectItem key={category.id} value={category.id.toString()}>
                                {category.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {errors.company_category_id && <p className="text-sm text-red-500">{errors.company_category_id}</p>}
            </div>
        </div>
    );
}

export default React.memo(CompanyDetails);
