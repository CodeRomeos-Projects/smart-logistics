import { Head } from '@inertiajs/react';
import { useState } from 'react';

import RegisterWithEmail from '@/components/register/register-with-email';
import RegisterWithMobileOTP from '@/components/register/register-with-mobile-otp';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AuthLayout from '@/layouts/auth-layout';

export default function Register() {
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
                    <RegisterWithMobileOTP />
                </TabsContent>
                <TabsContent value="email" className="mt-6">
                    <RegisterWithEmail />
                </TabsContent>
            </Tabs>
        </AuthLayout>
    );
}
