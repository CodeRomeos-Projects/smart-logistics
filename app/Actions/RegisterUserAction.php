<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\CompanyMemberRequested;
use App\Events\UserRegistered;
use App\Models\Company;
use App\Models\User;
use App\Repositories\CompanyMemberRepository;
use App\Repositories\CompanyRepository;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class RegisterUserAction
{
    public function __construct(
        private CompanyRepository $companyRepository,
        private CompanyMemberRepository $companyMemberRepository
    ) {
    }

    public function execute(array $data): User
    {
        return DB::transaction(function () use ($data) {
            // Check if company exists
            $company = null;
            $isNewCompany = $data['company_is_new'] ?? false;

            if (!$isNewCompany && isset($data['company_id'])) {
                $company = $this->companyRepository->findById((int) $data['company_id']);
            }

            // Create or get company
            if (!$company) {
                $company = $this->companyRepository->create([
                    'name' => $data['company_name'],
                    'registration_type' => 'new',
                    'verification_status' => 'pending',
                    'created_by' => null, // Will be set after user creation
                ]);
            }

            // Handle document upload if provided
            $documentPath = null;
            if (isset($data['verification_document']) && $data['verification_document']) {
                $uploadAction = app(UploadVerificationDocumentAction::class);
                $documentPath = $uploadAction->execute(
                    $data['verification_document'],
                    $company->id
                );
            }

            // Create user
            $user = User::create([
                'name' => $data['name'],
                'phone' => $data['phone'],
                'email' => $data['email'] ?? null,
                'password' => isset($data['password']) ? Hash::make($data['password']) : null,
                'company_id' => $company->id,
                'user_type' => $data['user_type'] ?? 'end_user',
            ]);

            // Update company created_by
            $company->update(['created_by' => $user->id]);

            // Handle company admin assignment
            if ($isNewCompany || !$company->hasAdmin()) {
                // First user becomes admin
                $company->update(['admin_user_id' => $user->id]);
                $this->companyMemberRepository->createMemberRequest($company, $user, [
                    'role' => 'admin',
                    'designation' => $data['designation'] ?? null,
                ])->update(['status' => 'approved', 'approved_at' => now()]);
            } else {
                // Existing company - create pending member request
                $member = $this->companyMemberRepository->createMemberRequest($company, $user, [
                    'role' => 'employee',
                    'designation' => $data['designation'] ?? null,
                ]);

                event(new CompanyMemberRequested($member, $company, $user));
            }

            // Update company verification document if uploaded
            if ($documentPath) {
                $company->update(['verification_document_path' => $documentPath]);
            }

            // If no document uploaded and individual registration
            if (!$documentPath && ($data['registration_type'] ?? null) === 'individual') {
                // Mark as individual registration
                $company->update(['registration_type' => 'individual']);
            }

            event(new UserRegistered($user));

            return $user;
        });
    }
}

