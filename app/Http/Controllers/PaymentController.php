<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\SetPaymentStatusAction;
use App\Http\Resources\PaymentResource;
use App\Models\Deal;
use App\Repositories\PaymentRepository;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class PaymentController extends Controller
{
    public function __construct(
        private SetPaymentStatusAction $setPaymentStatusAction,
        private PaymentRepository $paymentRepository
    ) {
    }

    public function index(Request $request): Response
    {
        $filters = $request->only(['status']);
        $payments = $this->paymentRepository->getByCompany(Auth::user()->company, $filters);

        return Inertia::render('Payments/Index', [
            'payments' => PaymentResource::collection($payments),
            'filters' => $filters,
        ]);
    }

    public function updateStatus(Request $request, int $dealId): RedirectResponse
    {
        $request->validate([
            'payment_status' => 'required|in:pending,cleared,credit,partial',
            'due_date' => 'required_if:payment_status,credit,partial|date|after:today',
            'remaining_amount' => 'required_if:payment_status,partial|numeric|min:0',
            'amount' => 'required|numeric|min:0',
        ]);

        $deal = Deal::findOrFail($dealId);
        $payment = $this->setPaymentStatusAction->execute(
            $deal,
            Auth::user(),
            $request->input('payment_status'),
            $request->only(['due_date', 'remaining_amount', 'amount'])
        );

        return redirect()->back()->with('success', 'Payment status updated');
    }
}
