import { useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type MobileLoginForm = {
    phone: string;
    otp: string;
};

export default function LoginWithMobileOTP() {
    const [otpSent, setOtpSent] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm<Required<MobileLoginForm>>({
        phone: '',
        otp: '',
    });

    const sendOTP: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login.mobile.send-otp'), {
            onSuccess: () => {
                setOtpSent(true);
                reset('otp');
            },
        });
    };

    const verifyOTP: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login.mobile.verify-otp'), {
            onFinish: () => reset('otp'),
        });
    };

    return (
        <form className="flex flex-col gap-6" onSubmit={otpSent ? verifyOTP : sendOTP}>
            <div className="grid gap-6">
                {!otpSent ? (
                    <div className="grid gap-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                            id="phone"
                            type="tel"
                            required
                            autoFocus
                            tabIndex={1}
                            autoComplete="tel"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            placeholder="+1234567890"
                            pattern="^\+[1-9]\d{1,14}$"
                        />
                        <InputError message={errors.phone} />
                        <Button type="submit" className="mt-4 w-full" tabIndex={2} disabled={processing}>
                            {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                            Send OTP
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-2">
                        <Label htmlFor="otp">Enter OTP</Label>
                        <Input
                            id="otp"
                            type="text"
                            required
                            autoFocus
                            tabIndex={1}
                            value={data.otp}
                            onChange={(e) => setData('otp', e.target.value)}
                            placeholder="Enter 6-digit OTP"
                            maxLength={6}
                            pattern="\d{6}"
                        />
                        <InputError message={errors.otp} />
                        <div className="flex gap-2">
                            <Button type="button" variant="outline" className="mt-4 w-full" onClick={() => setOtpSent(false)} disabled={processing}>
                                Change Number
                            </Button>
                            <Button type="submit" className="mt-4 w-full" tabIndex={2} disabled={processing}>
                                {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                                Verify OTP
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </form>
    );
}
