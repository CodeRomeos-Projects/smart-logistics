import { useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { useCallback } from 'react';

import InputError from '@/components/input-error';
import CompanyDetails from '@/components/register/company-details';
import LocationSelector from '@/components/register/location-selector';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type CompanyCategory = {
    id: number;
    name: string;
    description: string;
};

type Country = {
    id: number;
    name: string;
    iso3: string;
    phone_code: string;
};

type State = {
    id: number;
    name: string;
    country_id: number;
};

type City = {
    id: number;
    name: string;
    state_id: number;
    country_id: number;
};

type Props = {
    categories: CompanyCategory[];
    countries: Country[];
    states: State[];
    cities: City[];
    defaultCountry?: Country;
};

type RegisterForm = {
    name: string;
    phone: string;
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

type LocationErrors = {
    country_id?: string;
    state_id?: string;
    city_id?: string;
};

export default function RegisterWithMobileOTP({ categories, countries, states, cities, defaultCountry }: Props) {
    const { data, setData, post, processing, errors } = useForm<RegisterForm>({
        name: '',
        phone: '',
        company_name: '',
        gst_number: '',
        address: '',
        country_id: defaultCountry?.id || 0,
        state_id: 0,
        city_id: 0,
        postal_code: '',
        company_phone: '',
        company_email: '',
        website: '',
        company_category_id: 0,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('register.mobile.send-otp'));
    };

    const handleLocationChange = (location: { country_id: number; state_id: number; city_id: number }) => {
        setData((data) => ({
            ...data,
            ...location,
        }));
    };

    const handleCompanyDataChange = useCallback(
        (key: keyof RegisterForm, value: string | number) => {
            setData((data) => ({
                ...data,
                [key]: value,
            }));
        },
        [setData],
    );

    const locationErrors: LocationErrors = {
        country_id: errors.country_id,
        state_id: errors.state_id,
        city_id: errors.city_id,
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
                <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                        id="name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        autoComplete="name"
                        className={errors.name ? 'border-red-500' : ''}
                    />
                    <InputError message={errors.name} />
                </div>

                <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                        id="phone"
                        type="tel"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        required
                        autoComplete="tel"
                        className={errors.phone ? 'border-red-500' : ''}
                    />
                    <InputError message={errors.phone} />
                </div>
            </div>

            <CompanyDetails categories={categories} data={data} setData={handleCompanyDataChange} errors={errors} />

            <div className="space-y-4">
                <Label>Location</Label>
                <LocationSelector
                    countries={countries}
                    states={states}
                    cities={cities}
                    defaultCountry={defaultCountry}
                    onChange={handleLocationChange}
                    errors={locationErrors}
                />
            </div>

            <Button type="submit" className="w-full" disabled={processing}>
                {processing && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                Send OTP
            </Button>
        </form>
    );
}
