import { Head } from '@inertiajs/react';
import { useState } from 'react';

import LoginWithEmail from '@/components/login/login-with-email';
import LoginWithMobileOTP from '@/components/login/login-with-mobile-otp';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AuthLayout from '@/layouts/auth-layout';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const [activeTab, setActiveTab] = useState('mobile');

    return (
        <AuthLayout title="Log in to your account" description="Choose your preferred login method below">
            <Head title="Log in" />

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="mobile">Mobile OTP</TabsTrigger>
                    <TabsTrigger value="email">Email</TabsTrigger>
                </TabsList>
                <TabsContent value="mobile" className="mt-6">
                    <LoginWithMobileOTP />
                </TabsContent>
                <TabsContent value="email" className="mt-6">
                    <LoginWithEmail canResetPassword={canResetPassword} />
                </TabsContent>
            </Tabs>

            {status && <div className="mt-4 text-center text-sm font-medium text-green-600">{status}</div>}
        </AuthLayout>
    );
}
