<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Deal;
use App\Models\DealChain;
use Illuminate\Support\Facades\DB;

class DealChainRepository
{
    public function buildChain(Deal $deal): void
    {
        DB::transaction(function () use ($deal) {
            // Create chain entry for creator company
            DealChain::create([
                'deal_id' => $deal->id,
                'company_id' => $deal->creator_company_id,
                'position_in_chain' => 1,
                'buyer_company_id' => $deal->buyer_company_id,
                'seller_company_id' => $deal->seller_company_id,
                'visible_to_buyer' => true,
                'visible_to_seller' => true,
            ]);

            // If seller exists and is not the creator, create their chain entry
            if ($deal->seller_company_id && $deal->seller_company_id !== $deal->creator_company_id) {
                DealChain::create([
                    'deal_id' => $deal->id,
                    'company_id' => $deal->seller_company_id,
                    'position_in_chain' => 2,
                    'buyer_company_id' => $deal->creator_company_id, // They see creator as buyer
                    'seller_company_id' => null, // They don't see next seller
                    'visible_to_buyer' => true,
                    'visible_to_seller' => false,
                ]);
            }
        });
    }

    public function getVisibleDeals(int $companyId): \Illuminate\Support\Collection
    {
        return DealChain::where('company_id', $companyId)
            ->with(['deal.vessel', 'deal.buyer', 'deal.seller'])
            ->get()
            ->pluck('deal');
    }

    /**
     * Ordered chain rows for a deal (multi-hop visibility).
     *
     * @return \Illuminate\Database\Eloquent\Collection<int, DealChain>
     */
    public function getOrderedChainSteps(Deal $deal): \Illuminate\Database\Eloquent\Collection
    {
        return DealChain::where('deal_id', $deal->id)
            ->orderBy('position_in_chain')
            ->with(['company', 'buyerCompany', 'sellerCompany'])
            ->get();
    }

    public function companyCanViewDeal(Deal $deal, int $companyId): bool
    {
        return DealChain::where('deal_id', $deal->id)
            ->where('company_id', $companyId)
            ->exists();
    }
}

