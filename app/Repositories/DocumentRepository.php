<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Deal;
use App\Models\Document;
use Illuminate\Database\Eloquent\Collection;

class DocumentRepository
{
    public function create(array $data): Document
    {
        return Document::create($data);
    }

    public function getByDeal(Deal $deal, ?string $type = null): Collection
    {
        $query = Document::where('deal_id', $deal->id);

        if ($type) {
            $query->where('document_type', $type);
        }

        return $query->with('uploadedBy')->get();
    }

    public function syncToChain(Document $document): void
    {
        if ($document->document_type === 'gatepass' && $document->deal_id) {
            $deal = $document->deal;
            // Get all companies in chain
            $chainCompanies = \App\Models\DealChain::where('deal_id', $deal->id)
                ->pluck('company_id')
                ->toArray();

            $document->update([
                'visible_to' => $chainCompanies,
            ]);
        }
    }
}

