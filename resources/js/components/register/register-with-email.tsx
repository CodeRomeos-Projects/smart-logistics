import { useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler, useCallback, useState } from 'react';

import InputError from '@/components/input-error';
import CompanyAutocomplete from '@/components/register/company-autocomplete';
import CompanyDetailsNew from '@/components/register/company-details-new';
import LocationSelector from '@/components/register/location-selector';
import TextLink from '@/components/text-link';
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

type RegisterForm = {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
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

type Props = {
    categories: CompanyCategory[];
    countries: Country[];
    states: State[];
    cities: City[];
    defaultCountry?: Country;
};

export default function RegisterWithEmail({ categories, countries, states, cities, defaultCountry }: Props) {
    const [isNewCompany, setIsNewCompany] = useState(true);

    const { data, setData, post, processing, errors, reset } = useForm<RegisterForm & { user_type?: string }>({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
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

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            forceFormData: true, // Required for file upload
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const handleCompanyChange = useCallback((companyName: string, companyUuid: string | null, isNew: boolean) => {
        setIsNewCompany(isNew);
        setData((prevData) => ({
            ...prevData,
            company_name: companyName,
            company_uuid: companyUuid,
            company_is_new: isNew,
        }));
    }, [setData]);

    const handleLocationChange = useCallback((location: { country_id: number; state_id: number; city_id: number }) => {
        setData((data) => ({
            ...data,
            ...location,
        }));
    }, [setData]);

    const handleCompanyDataChange = useCallback(
        (key: keyof RegisterForm, value: string | number | File | null) => {
            setData((data) => ({
                ...data,
                [key]: value,
            }));
        },
        [setData],
    );

    return (
        <form className="flex flex-col gap-6" onSubmit={submit}>
            <div className="grid gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                        id="name"
                        type="text"
                        required
                        autoFocus
                        tabIndex={1}
                        autoComplete="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        disabled={processing}
                        placeholder="Full name"
                        className={errors.name ? 'border-red-500' : ''}
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                        id="phone"
                        type="tel"
                        required
                        tabIndex={2}
                        autoComplete="tel"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        disabled={processing}
                        placeholder="+91 1234567890"
                        className={errors.phone ? 'border-red-500' : ''}
                    />
                    <InputError message={errors.phone} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="email">Email address</Label>
                    <Input
                        id="email"
                        type="email"
                        required
                        tabIndex={3}
                        autoComplete="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        disabled={processing}
                        placeholder="email@example.com"
                        className={errors.email ? 'border-red-500' : ''}
                    />
                    <InputError message={errors.email} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        required
                        tabIndex={4}
                        autoComplete="new-password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        disabled={processing}
                        placeholder="Password"
                        className={errors.password ? 'border-red-500' : ''}
                    />
                    <InputError message={errors.password} />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="password_confirmation">Confirm password</Label>
                    <Input
                        id="password_confirmation"
                        type="password"
                        required
                        tabIndex={5}
                        autoComplete="new-password"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        disabled={processing}
                        placeholder="Confirm password"
                        className={errors.password_confirmation ? 'border-red-500' : ''}
                    />
                    <InputError message={errors.password_confirmation} />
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
                    <div className="flex justify-end mt-[-1rem]">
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
                    <div className="grid gap-2">
                        <Label htmlFor="designation">Designation *</Label>
                        <Input
                            id="designation"
                            type="text"
                            required
                            tabIndex={6}
                            value={data.designation}
                            onChange={(e) => setData('designation', e.target.value)}
                            disabled={processing}
                            placeholder="e.g., Manager, Sales Executive"
                            className={errors.designation ? 'border-red-500' : ''}
                        />
                        <InputError message={errors.designation} />
                        <p className="text-xs text-muted-foreground">
                            Your designation in the company (required for approval)
                        </p>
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
                                errors={{
                                    country_id: errors.country_id,
                                    state_id: errors.state_id,
                                    city_id: errors.city_id,
                                }}
                            />
                        </div>
                    </>
                )}

                <Button type="submit" className="mt-2 w-full" tabIndex={7} disabled={processing}>
                    {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                    Create account
                </Button>
            </div>

            <div className="text-muted-foreground text-center text-sm">
                Already have an account?{' '}
                <TextLink href={route('login')} tabIndex={8}>
                    Log in
                </TextLink>
            </div>
        </form>
    );
}
