import { Head } from '@inertiajs/react';
import { useState } from 'react';

import RegisterWithEmail from '@/components/register/register-with-email';
import RegisterWithMobileOTP from '@/components/register/register-with-mobile-otp';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AuthLayout from '@/layouts/auth-layout';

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
    companyCategories: CompanyCategory[];
    countries: Country[];
    states: State[];
    cities: City[];
    defaultCountry?: Country;
};

export default function Register({ companyCategories, countries, states, cities, defaultCountry }: Props) {
    const [activeTab, setActiveTab] = useState('mobile');

    return (
        <AuthLayout title="Create an account" description="Choose your preferred registration method below">
            <Head title="Register" />

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="mobile">Mobile OTP</TabsTrigger>
                    <TabsTrigger value="email">Email</TabsTrigger>
                </TabsList>
                <TabsContent value="mobile" className="mt-6">
                    <RegisterWithMobileOTP
                        categories={companyCategories}
                        countries={countries}
                        states={states}
                        cities={cities}
                        defaultCountry={defaultCountry}
                    />
                </TabsContent>
                <TabsContent value="email" className="mt-6">
                    <RegisterWithEmail
                        categories={companyCategories}
                        countries={countries}
                        states={states}
                        cities={cities}
                        defaultCountry={defaultCountry}
                    />
                </TabsContent>
            </Tabs>
        </AuthLayout>
    );
}
