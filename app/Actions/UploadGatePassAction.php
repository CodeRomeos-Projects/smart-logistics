<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\GatePassUploaded;
use App\Models\Deal;
use App\Models\Document;
use App\Models\User;
use App\Repositories\DocumentRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class UploadGatePassAction
{
    public function __construct(
        private DocumentRepository $documentRepository
    ) {
    }

    public function execute(Deal $deal, User $user, UploadedFile $file): Document
    {
        return DB::transaction(function () use ($deal, $user, $file) {
            // Store file
            $path = $file->store("documents/gatepass/{$deal->id}", 'public');

            // Create document record
            $document = $this->documentRepository->create([
                'deal_id' => $deal->id,
                'document_type' => 'gatepass',
                'uploaded_by' => $user->id,
                'file_path' => $path,
                'file_name' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'mime_type' => $file->getMimeType(),
            ]);

            // Sync to entire chain
            $this->documentRepository->syncToChain($document);

            event(new GatePassUploaded($document, $deal, $user));

            return $document;
        });
    }
}

