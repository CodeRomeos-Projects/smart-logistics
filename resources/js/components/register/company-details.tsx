import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type CompanyDetailsForm = {
    company_name: string;
    gst_number: string;
    address: string;
    city: string;
    state: string;
    country: string;
    postal_code: string;
    company_phone: string;
    company_email: string;
    website: string;
    company_category_id: string;
};

type CompanyCategory = {
    id: number;
    name: string;
    description: string;
};

type Props = {
    categories: CompanyCategory[];
    processing: boolean;
    errors: Partial<Record<keyof CompanyDetailsForm, string>>;
    data: CompanyDetailsForm;
    setData: (key: keyof CompanyDetailsForm, value: string) => void;
};

export default function CompanyDetails({ categories, processing, errors, data, setData }: Props) {
    return (
        <div className="grid gap-6">
            <div className="grid gap-2">
                <Label htmlFor="company_name">Company Name</Label>
                <Input
                    id="company_name"
                    type="text"
                    required
                    value={data.company_name}
                    onChange={(e) => setData('company_name', e.target.value)}
                    disabled={processing}
                    placeholder="Enter company name"
                />
                <InputError message={errors.company_name} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="gst_number">GST Number (Optional)</Label>
                <Input
                    id="gst_number"
                    type="text"
                    value={data.gst_number}
                    onChange={(e) => setData('gst_number', e.target.value)}
                    disabled={processing}
                    placeholder="Enter GST number"
                />
                <InputError message={errors.gst_number} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="company_category_id">Company Category</Label>
                <Select value={data.company_category_id} onValueChange={(value) => setData('company_category_id', value)} disabled={processing}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select company category" />
                    </SelectTrigger>
                    <SelectContent>
                        {categories.map((category) => (
                            <SelectItem key={category.id} value={category.id.toString()}>
                                {category.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <InputError message={errors.company_category_id} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="address">Address</Label>
                <Input
                    id="address"
                    type="text"
                    required
                    value={data.address}
                    onChange={(e) => setData('address', e.target.value)}
                    disabled={processing}
                    placeholder="Enter company address"
                />
                <InputError message={errors.address} />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                        id="city"
                        type="text"
                        required
                        value={data.city}
                        onChange={(e) => setData('city', e.target.value)}
                        disabled={processing}
                        placeholder="Enter city"
                    />
                    <InputError message={errors.city} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="state">State/Province</Label>
                    <Input
                        id="state"
                        type="text"
                        required
                        value={data.state}
                        onChange={(e) => setData('state', e.target.value)}
                        disabled={processing}
                        placeholder="Enter state/province"
                    />
                    <InputError message={errors.state} />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                        id="country"
                        type="text"
                        required
                        value={data.country}
                        onChange={(e) => setData('country', e.target.value)}
                        disabled={processing}
                        placeholder="Enter country"
                    />
                    <InputError message={errors.country} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="postal_code">Postal Code</Label>
                    <Input
                        id="postal_code"
                        type="text"
                        required
                        value={data.postal_code}
                        onChange={(e) => setData('postal_code', e.target.value)}
                        disabled={processing}
                        placeholder="Enter postal code"
                    />
                    <InputError message={errors.postal_code} />
                </div>
            </div>

            <div className="grid gap-2">
                <Label htmlFor="company_phone">Company Phone</Label>
                <Input
                    id="company_phone"
                    type="tel"
                    required
                    value={data.company_phone}
                    onChange={(e) => setData('company_phone', e.target.value)}
                    disabled={processing}
                    placeholder="+1234567890"
                    pattern="^\+[1-9]\d{1,14}$"
                />
                <InputError message={errors.company_phone} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="company_email">Company Email</Label>
                <Input
                    id="company_email"
                    type="email"
                    required
                    value={data.company_email}
                    onChange={(e) => setData('company_email', e.target.value)}
                    disabled={processing}
                    placeholder="company@example.com"
                />
                <InputError message={errors.company_email} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="website">Website (Optional)</Label>
                <Input
                    id="website"
                    type="url"
                    value={data.website}
                    onChange={(e) => setData('website', e.target.value)}
                    disabled={processing}
                    placeholder="https://example.com"
                />
                <InputError message={errors.website} />
            </div>
        </div>
    );
}
