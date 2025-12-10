<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\PurchaseBillUploaded;
use App\Models\Deal;
use App\Models\Document;
use App\Models\User;
use App\Repositories\DocumentRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

class UploadPurchaseBillAction
{
    public function __construct(
        private DocumentRepository $documentRepository
    ) {
    }

    public function execute(Deal $deal, User $user, UploadedFile $file): Document
    {
        return DB::transaction(function () use ($deal, $user, $file) {
            // Verify user is buyer
            if ($deal->buyer_company_id !== $user->company_id) {
                throw new \Exception('Only buyer can upload purchase bill');
            }

            // Store file
            $path = $file->store("documents/purchase-bills/{$deal->id}", 'public');

            // Create purchase bill document
            $purchaseBill = $this->documentRepository->create([
                'deal_id' => $deal->id,
                'document_type' => 'purchase_bill',
                'uploaded_by' => $user->id,
                'uploaded_for_company_id' => $user->company_id,
                'file_path' => $path,
                'file_name' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'mime_type' => $file->getMimeType(),
                'visible_to' => [$user->company_id], // Only visible to buyer
            ]);

            // If sale bill exists, link them
            $saleBill = Document::where('deal_id', $deal->id)
                ->where('document_type', 'sale_bill')
                ->where('uploaded_for_company_id', $user->company_id)
                ->first();

            if ($saleBill) {
                // Link sale bill to purchase bill (same file reference)
                $purchaseBill->update([
                    'file_path' => $saleBill->file_path, // Use same file
                ]);
            }

            event(new PurchaseBillUploaded($purchaseBill, $deal, $user));

            return $purchaseBill;
        });
    }
}

