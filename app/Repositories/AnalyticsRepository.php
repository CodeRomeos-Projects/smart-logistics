<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Company;
use App\Models\Deal;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class AnalyticsRepository
{
    public function getLoadingOverview(Company $company, int $days = 5): array
    {
        $startDate = Carbon::now()->subDays($days);

        $deals = Deal::where('creator_company_id', $company->id)
            ->where('created_at', '>=', $startDate)
            ->selectRaw('DATE(created_at) as date,
                         COUNT(*) as total,
                         SUM(CASE WHEN sharing_status = "shared" THEN 1 ELSE 0 END) as loaded,
                         SUM(CASE WHEN sharing_status = "cancelled" THEN 1 ELSE 0 END) as cancelled')
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return $deals->map(function ($deal) {
            return [
                'date' => $deal->date,
                'loaded' => (int) $deal->loaded,
                'cancelled' => (int) $deal->cancelled,
                'total' => (int) $deal->total,
            ];
        })->toArray();
    }

    public function getStockOverview(Company $company): array
    {
        $stock = \App\Models\Stock::where('company_id', $company->id)
            ->with('vessel')
            ->get();

        return $stock->map(function ($item) {
            return [
                'vessel_id' => $item->vessel_id,
                'vessel_name' => $item->vessel->name,
                'total_quantity' => (float) $item->total_quantity,
                'sold_quantity' => (float) $item->sold_quantity,
                'remaining_quantity' => (float) $item->remaining_quantity,
            ];
        })->toArray();
    }

    public function getDealStats(Company $company, ?Carbon $startDate = null, ?Carbon $endDate = null): array
    {
        $query = Deal::where(function ($q) use ($company) {
            $q->where('buyer_company_id', $company->id)
              ->orWhere('seller_company_id', $company->id)
              ->orWhere('creator_company_id', $company->id);
        });

        if ($startDate) {
            $query->where('created_at', '>=', $startDate);
        }

        if ($endDate) {
            $query->where('created_at', '<=', $endDate);
        }

        $today = Carbon::today();
        $thisWeek = Carbon::now()->startOfWeek();
        $thisMonth = Carbon::now()->startOfMonth();

        return [
            'today' => (clone $query)->whereDate('created_at', $today)->count(),
            'this_week' => (clone $query)->where('created_at', '>=', $thisWeek)->count(),
            'this_month' => (clone $query)->where('created_at', '>=', $thisMonth)->count(),
            'total' => $query->count(),
        ];
    }

    public function getPaymentSummary(Company $company): array
    {
        $payments = \App\Models\Payment::where(function ($q) use ($company) {
            $q->where('buyer_company_id', $company->id)
              ->orWhere('seller_company_id', $company->id);
        })->get();

        return [
            'cleared' => $payments->where('payment_status', 'cleared')->count(),
            'pending' => $payments->where('payment_status', 'pending')->count(),
            'credit' => $payments->where('payment_status', 'credit')->count(),
            'partial' => $payments->where('payment_status', 'partial')->count(),
            /** Count of payments that are past due (derived; not a DB enum value). */
            'overdue' => $payments->filter(fn ($p) => $p->isOverdue())->count(),
        ];
    }
}

