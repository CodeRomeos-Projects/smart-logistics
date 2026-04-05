<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\UserType;
use App\Events\CompanyMemberRequested;
use App\Events\UserRegistered;
use App\Models\Company;
use App\Models\User;
use App\Repositories\CompanyMemberRepository;
use App\Repositories\CompanyRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class RegisterUserAction
{
    public function __construct(
        private CompanyRepository $companyRepository,
        private CompanyMemberRepository $companyMemberRepository
    ) {}

    public function execute(array $data): User
    {
        return DB::transaction(function () use ($data) {
            $company = null;
            $isNewCompany = $data['company_is_new'] ?? false;

            if (! $isNewCompany && isset($data['company_id'])) {
                $company = $this->companyRepository->findById((int) $data['company_id']);
            }

            if (! $company) {
                $companyAttrs = [
                    'name' => $data['company_name'],
                    'registration_type' => 'new',
                    'verification_status' => 'pending',
                    'created_by' => null,
                ];
                $companyAttrs = array_merge($companyAttrs, $this->optionalCompanyProfileFields($data));
                $company = $this->companyRepository->create($companyAttrs);
            }

            $documentPath = null;
            if (isset($data['verification_document']) && $data['verification_document']) {
                $uploadAction = app(UploadVerificationDocumentAction::class);
                $documentPath = $uploadAction->execute(
                    $data['verification_document'],
                    $company->id
                );
            }

            $userType = UserType::tryFromMixed($data['user_type'] ?? null);

            $user = User::create([
                'name' => $data['name'],
                'phone' => $data['phone'],
                'email' => $data['email'] ?? null,
                'password' => isset($data['password']) ? Hash::make($data['password']) : null,
                'company_id' => $company->id,
                'user_type' => $userType,
            ]);

            $company->update(['created_by' => $user->id]);

            if ($isNewCompany || ! $company->hasAdmin()) {
                $company->update(['admin_user_id' => $user->id]);
                $this->companyMemberRepository->createMemberRequest($company, $user, [
                    'role' => 'admin',
                    'designation' => $data['designation'] ?? null,
                ])->update(['status' => 'approved', 'approved_at' => now()]);
            } else {
                $member = $this->companyMemberRepository->createMemberRequest($company, $user, [
                    'role' => 'employee',
                    'designation' => $data['designation'] ?? null,
                ]);

                event(new CompanyMemberRequested($member, $company, $user));
            }

            if ($documentPath) {
                $company->update(['verification_document_path' => $documentPath]);
            }

            if (! $documentPath && ($data['registration_type'] ?? null) === 'individual') {
                $company->update(['registration_type' => 'individual']);
            }

            event(new UserRegistered($user));

            return $user;
        });
    }

    /**
     * Optional address / GST / location fields when registering a new company (e.g. email or mobile OTP flow).
     *
     * @return array<string, mixed>
     */
    private function optionalCompanyProfileFields(array $data): array
    {
        $out = [];
        foreach (['gst_number', 'address', 'city_id', 'state_id', 'country_id', 'postal_code', 'website', 'company_category_id'] as $key) {
            if (! array_key_exists($key, $data)) {
                continue;
            }
            $v = $data[$key];
            if ($v === null || $v === '') {
                continue;
            }
            $out[$key] = $v;
        }
        if (! empty($data['company_phone'])) {
            $out['phone'] = $data['company_phone'];
        }
        if (! empty($data['company_email'])) {
            $out['email'] = $data['company_email'];
        }

        return $out;
    }
}
