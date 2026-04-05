import { useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { useCallback, useState } from 'react';

import InputError from '@/components/input-error';
import CompanyAutocomplete from '@/components/register/company-autocomplete';
import CompanyDetailsNew from '@/components/register/company-details-new';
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
    company_is_new: boolean;
    company_uuid: string | null;
    designation: string;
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
    verification_document?: File | null;
};

type LocationErrors = {
    country_id?: string;
    state_id?: string;
    city_id?: string;
};

export default function RegisterWithMobileOTP({ categories, countries, states, cities, defaultCountry }: Props) {
    const [isNewCompany, setIsNewCompany] = useState(true);

    const { data, setData, post, processing, errors } = useForm<RegisterForm & { user_type?: string }>({
        name: '',
        phone: '',
        company_name: '',
        company_is_new: true,
        company_uuid: null,
        designation: '',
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
        verification_document: null,
        user_type: 'trader',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(data);

        post(route('register.mobile.send-otp'), {
            forceFormData: true, // Required for file upload
        });
    };

    const handleCompanyChange = useCallback(
        (companyName: string, companyUuid: string | null, isNew: boolean) => {
            setIsNewCompany(isNew);
            setData((prevData) => ({
                ...prevData,
                company_name: companyName,
                company_uuid: companyUuid,
                company_is_new: isNew,
            }));
        },
        [setData],
    );

    const handleLocationChange = useCallback(
        (location: { country_id: number; state_id: number; city_id: number }) => {
            setData((data) => ({
                ...data,
                ...location,
            }));
        },
        [setData],
    );

    const handleCompanyDataChange = useCallback(
        (key: keyof RegisterForm, value: string | number | File | null) => {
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
                        disabled={processing}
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
                        disabled={processing}
                        placeholder="+91 1234567890"
                    />
                    <InputError message={errors.phone} />
                </div>
            </div>

            <div className="mt-6">
                <h3 className="text-lg font-medium">Company Details</h3>
                <p className="text-muted-foreground text-sm">
                    {isNewCompany
                        ? 'Create a new company or search for an existing one.'
                        : 'You are joining an existing company. Your request will be sent for approval.'}
                </p>
            </div>

            {!isNewCompany ? (
                <CompanyAutocomplete
                    value={data.company_name}
                    selectedCompanyUuid={data.company_uuid}
                    isNewCompany={isNewCompany}
                    onChange={handleCompanyChange}
                    error={errors.company_name || errors.company_uuid}
                    disabled={processing}
                />
            ) : (
                <div className="mt-[-1rem] flex justify-end">
                    <button
                        type="button"
                        onClick={() => handleCompanyChange('', null, false)}
                        className="text-sm font-medium text-blue-600 hover:text-blue-500 hover:underline"
                    >
                        Join an existing company instead
                    </button>
                </div>
            )}

            {!isNewCompany && (
                <div className="space-y-2">
                    <Label htmlFor="designation">Designation *</Label>
                    <Input
                        id="designation"
                        type="text"
                        required
                        value={data.designation}
                        onChange={(e) => setData('designation', e.target.value)}
                        disabled={processing}
                        placeholder="e.g., Manager, Sales Executive"
                        className={errors.designation ? 'border-red-500' : ''}
                    />
                    <InputError message={errors.designation} />
                    <p className="text-muted-foreground text-xs">Your designation in the company (required for approval)</p>
                </div>
            )}

            {isNewCompany && (
                <>
                    <CompanyDetailsNew
                        categories={categories}
                        data={{
                            company_name: data.company_name,
                            gst_number: data.gst_number,
                            address: data.address,
                            postal_code: data.postal_code,
                            company_phone: data.company_phone,
                            company_email: data.company_email,
                            website: data.website,
                            company_category_id: data.company_category_id,
                            verification_document: data.verification_document,
                        }}
                        setData={handleCompanyDataChange}
                        errors={errors}
                        required={true}
                    />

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
                </>
            )}

            <Button type="submit" className="w-full" disabled={processing}>
                {processing && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                Send OTP
            </Button>
        </form>
    );
}
