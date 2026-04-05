<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Company;
use App\Models\Deal;
use App\Repositories\DealChainRepository;

class GetDealChainAction
{
    public function __construct(
        private DealChainRepository $chainRepository
    ) {
    }

    /**
     * Structured chain for API / Inertia consumers.
     *
     * @return array<string, mixed>|null null if company cannot view this deal
     */
    public function buildChainResponse(Deal $deal, Company $company): ?array
    {
        if (! $this->chainRepository->companyCanViewDeal($deal, $company->id)) {
            return null;
        }

        $deal->loadMissing(['vessel']);

        $steps = $this->chainRepository->getOrderedChainSteps($deal);

        return [
            'deal_uuid' => $deal->uuid,
            'truck_number' => $deal->truck_number,
            'vessel' => [
                'uuid' => $deal->vessel->uuid,
                'name' => $deal->vessel->name,
            ],
            'steps' => $steps->map(function ($row) {
                return [
                    'position' => $row->position_in_chain,
                    'company' => $row->company ? [
                        'uuid' => $row->company->uuid,
                        'name' => $row->company->name,
                    ] : null,
                    'buyer_company' => $row->buyerCompany ? [
                        'uuid' => $row->buyerCompany->uuid,
                        'name' => $row->buyerCompany->name,
                    ] : null,
                    'seller_company' => $row->sellerCompany ? [
                        'uuid' => $row->sellerCompany->uuid,
                        'name' => $row->sellerCompany->name,
                    ] : null,
                    'visible_to_buyer' => $row->visible_to_buyer,
                    'visible_to_seller' => $row->visible_to_seller,
                ];
            })->values()->all(),
        ];
    }
}
