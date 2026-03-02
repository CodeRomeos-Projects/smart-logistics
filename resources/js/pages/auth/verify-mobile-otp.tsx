import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

export default function VerifyMobileOTP() {
    const { data, setData, post, processing, errors, reset } = useForm({
        otp: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register.mobile.verify-otp'), {
            onFinish: () => reset('otp'),
        });
    };

    return (
        <AuthLayout
            title="Verify your mobile number"
            description="Enter the 6-digit code we sent to your phone to complete your registration."
        >
            <Head title="Verify Mobile OTP" />

            <form onSubmit={submit} className="space-y-6">
                <div className="grid gap-2">
                    <Label htmlFor="otp">OTP Code</Label>
                    <Input
                        id="otp"
                        type="text"
                        name="otp"
                        value={data.otp}
                        className="mt-1 block w-full text-center text-2xl tracking-[1em]"
                        autoFocus
                        onChange={(e) => setData('otp', e.target.value)}
                        placeholder="000000"
                        maxLength={6}
                        required
                    />

                    <InputError message={errors.otp} className="mt-2" />
                </div>

                <div className="flex items-center justify-end">
                    <Button className="w-full" disabled={processing}>
                        {processing && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                        Verify OTP & Register
                    </Button>
                </div>
            </form>
        </AuthLayout>
    );
}
