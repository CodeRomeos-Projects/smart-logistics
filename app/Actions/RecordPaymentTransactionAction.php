<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Payment;
use App\Models\User;
use App\Repositories\PaymentRepository;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Support\Facades\DB;

class RecordPaymentTransactionAction
{
    public function __construct(
        private PaymentRepository $paymentRepository
    ) {
    }

    public function execute(Payment $payment, User $user, array $data): \App\Models\PaymentTransaction
    {
        return DB::transaction(function () use ($payment, $user, $data) {
            $cid = $user->company_id;
            if ($cid !== $payment->buyer_company_id && $cid !== $payment->seller_company_id) {
                throw new AuthorizationException('You cannot record transactions for this payment.');
            }

            return $this->paymentRepository->recordTransaction($payment, array_merge($data, [
                'created_by' => $user->id,
            ]));
        });
    }
}
