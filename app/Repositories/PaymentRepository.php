<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Company;
use App\Models\Payment;
use Illuminate\Database\Eloquent\Collection;

class PaymentRepository
{
    public function create(array $data): Payment
    {
        return Payment::create($data);
    }

    public function updateStatus(Payment $payment, string $status, array $data = []): bool
    {
        return $payment->update(array_merge([
            'payment_status' => $status,
        ], $data));
    }

    public function getByCompany(Company $company, array $filters = []): Collection
    {
        $query = Payment::where(function ($q) use ($company) {
            $q->where('buyer_company_id', $company->id)
              ->orWhere('seller_company_id', $company->id);
        });

        if (isset($filters['status'])) {
            $query->where('payment_status', $filters['status']);
        }

        return $query->with(['deal', 'buyerCompany', 'sellerCompany', 'transactions.createdBy'])->latest()->get();
    }

    public function getOverdue(Company $company): Collection
    {
        return Payment::where(function ($q) use ($company) {
            $q->where('buyer_company_id', $company->id)
              ->orWhere('seller_company_id', $company->id);
        })
        ->whereIn('payment_status', ['credit', 'partial'])
        ->where('due_date', '<', now())
        ->get();
    }

    public function recordTransaction(Payment $payment, array $data): \App\Models\PaymentTransaction
    {
        return $payment->transactions()->create($data);
    }
}

