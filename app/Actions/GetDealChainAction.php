<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Company;
use App\Models\Deal;
use App\Repositories\DealChainRepository;
use Illuminate\Database\Eloquent\Collection;

class GetDealChainAction
{
    public function __construct(
        private DealChainRepository $chainRepository
    ) {
    }

    public function execute(Deal $deal, Company $company): ?Deal
    {
        // Get visible deals for company
        $visibleDeals = $this->chainRepository->getVisibleDeals($company->id);

        // Find the deal in visible deals (limited visibility)
        $visibleDeal = $visibleDeals->firstWhere('id', $deal->id);

        if (!$visibleDeal) {
            return null; // Company doesn't have access
        }

        // Return deal with limited visibility (only direct buyer/seller)
        return $visibleDeal;
    }

    public function getChainForCompany(Deal $deal, Company $company): Collection
    {
        // Get all chain entries for this deal
        $chainEntries = \App\Models\DealChain::where('deal_id', $deal->id)
            ->where('company_id', $company->id)
            ->with(['buyerCompany', 'sellerCompany'])
            ->get();

        return $chainEntries;
    }
}

