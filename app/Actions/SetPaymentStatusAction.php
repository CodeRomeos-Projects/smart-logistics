<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\PaymentStatusChanged;
use App\Models\Deal;
use App\Models\Payment;
use App\Models\User;
use App\Repositories\PaymentRepository;
use Illuminate\Support\Facades\DB;

class SetPaymentStatusAction
{
    public function __construct(
        private PaymentRepository $paymentRepository
    ) {
    }

    public function execute(Deal $deal, User $user, string $status, array $data = []): Payment
    {
        return DB::transaction(function () use ($deal, $user, $status, $data) {
            // Verify user is seller
            if ($deal->seller_company_id !== $user->company_id) {
                throw new \Exception('Only seller can set payment status');
            }

            // Get or create payment
            $payment = Payment::firstOrCreate(
                ['deal_id' => $deal->id],
                [
                    'buyer_company_id' => $deal->buyer_company_id,
                    'seller_company_id' => $deal->seller_company_id,
                    'amount' => $data['amount'] ?? 0,
                    'payment_status' => 'pending',
                    'created_by' => $user->id,
                ]
            );

            // Update payment status
            $updateData = [
                'payment_status' => $status,
                'amount' => $data['amount'] ?? 0,
            ];

            if (array_key_exists('notes', $data)) {
                $updateData['notes'] = $data['notes'];
            }

            if ($status === 'credit' || $status === 'partial') {
                $updateData['due_date'] = $data['due_date'] ?? null;
            }

            if ($status === 'partial') {
                $updateData['remaining_amount'] = $data['remaining_amount'] ?? null;
            }

            if ($status === 'cleared') {
                $updateData['payment_date'] = now();
            }

            $this->paymentRepository->updateStatus($payment, $status, $updateData);

            event(new PaymentStatusChanged($payment, $user));

            return $payment->fresh();
        });
    }
}

