import { useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

import InputError from '@/components/input-error';
import CompanyDetails from '@/components/register/company-details';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type CompanyCategory = {
    id: number;
    name: string;
    description: string;
};

type RegisterForm = {
    name: string;
    phone: string;
    otp: string;
    company_name: string;
    registration_number: string;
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

type Props = {
    categories: CompanyCategory[];
};

export default function RegisterWithMobileOTP({ categories }: Props) {
    const [otpSent, setOtpSent] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm<Required<RegisterForm>>({
        name: '',
        phone: '',
        otp: '',
        company_name: '',
        registration_number: '',
        address: '',
        city: '',
        state: '',
        country: '',
        postal_code: '',
        company_phone: '',
        company_email: '',
        website: '',
        company_category_id: '',
    });

    const sendOTP: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register.mobile.send-otp'), {
            onSuccess: () => {
                setOtpSent(true);
                reset('otp');
            },
        });
    };

    const verifyOTP: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register.mobile.verify-otp'), {
            onFinish: () => reset('otp'),
        });
    };

    return (
        <form className="flex flex-col gap-6" onSubmit={otpSent ? verifyOTP : sendOTP}>
            <div className="grid gap-6">
                {!otpSent ? (
                    <>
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
                            />
                            <InputError message={errors.name} />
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
                                placeholder="+1234567890"
                                pattern="^\+[1-9]\d{1,14}$"
                            />
                            <InputError message={errors.phone} />
                        </div>

                        <div className="mt-6">
                            <h3 className="text-lg font-medium">Company Details</h3>
                            <p className="text-muted-foreground text-sm">Please provide your company information below.</p>
                        </div>

                        <CompanyDetails categories={categories} processing={processing} errors={errors} data={data} setData={setData} />

                        <Button type="submit" className="mt-4 w-full" tabIndex={3} disabled={processing}>
                            {processing && <LoaderCircle className="h-4 w-4 animate-spin" />}
                            Send OTP
                        </Button>
                    </>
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
                            disabled={processing}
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
