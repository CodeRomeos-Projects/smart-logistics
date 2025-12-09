<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\SaleBillUploaded;
use App\Models\Deal;
use App\Models\Document;
use App\Models\User;
use App\Repositories\DocumentRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

class UploadSaleBillAction
{
    public function __construct(
        private DocumentRepository $documentRepository
    ) {
    }

    public function execute(Deal $deal, User $user, UploadedFile $file, ?float $ratePerMt = null): Document
    {
        return DB::transaction(function () use ($deal, $user, $file, $ratePerMt) {
            // Store file
            $path = $file->store("documents/sale-bills/{$deal->id}", 'public');

            // Create sale bill document
            $saleBill = $this->documentRepository->create([
                'deal_id' => $deal->id,
                'document_type' => 'sale_bill',
                'uploaded_by' => $user->id,
                'uploaded_for_company_id' => $deal->buyer_company_id, // Visible to buyer
                'file_path' => $path,
                'file_name' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'mime_type' => $file->getMimeType(),
                'visible_to' => [$deal->buyer_company_id], // Only visible to direct buyer
            ]);

            // Auto-create purchase bill for buyer
            $purchaseBill = $this->documentRepository->create([
                'deal_id' => $deal->id,
                'document_type' => 'purchase_bill',
                'uploaded_by' => $user->id,
                'uploaded_for_company_id' => $deal->buyer_company_id,
                'file_path' => $path, // Same file, different document type
                'file_name' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'mime_type' => $file->getMimeType(),
                'visible_to' => [$deal->buyer_company_id],
            ]);

            // If rate provided, create rate record
            if ($ratePerMt) {
                \App\Models\Rate::create([
                    'deal_id' => $deal->id,
                    'company_id' => $user->company_id,
                    'rate_type' => 'sale',
                    'rate_per_mt' => $ratePerMt,
                    'created_by' => $user->id,
                ]);

                // Create purchase rate for buyer
                \App\Models\Rate::create([
                    'deal_id' => $deal->id,
                    'company_id' => $deal->buyer_company_id,
                    'rate_type' => 'purchase',
                    'rate_per_mt' => $ratePerMt, // Same rate
                    'created_by' => $user->id,
                ]);
            }

            event(new SaleBillUploaded($saleBill, $deal, $user));

            return $saleBill;
        });
    }
}

