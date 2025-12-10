<?php

declare(strict_types=1);

namespace App\Actions;

use App\Events\LPRUploaded;
use App\Models\Document;
use App\Models\User;
use App\Models\Vessel;
use App\Repositories\DocumentRepository;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

class UploadLPRAction
{
    public function __construct(
        private DocumentRepository $documentRepository
    ) {
    }

    public function execute(Vessel $vessel, User $user, UploadedFile $file): Document
    {
        return DB::transaction(function () use ($vessel, $user, $file) {
            // Verify user is GPGO team member
            if (!$user->isGPGO()) {
                throw new \Exception('Only GPGO team can upload LPR');
            }

            // Store file
            $path = $file->store("documents/lpr/{$vessel->id}", 'public');

            // Create LPR document
            $lpr = $this->documentRepository->create([
                'vessel_id' => $vessel->id,
                'document_type' => 'lpr',
                'uploaded_by' => $user->id,
                'file_path' => $path,
                'file_name' => $file->getClientOriginalName(),
                'file_size' => $file->getSize(),
                'mime_type' => $file->getMimeType(),
                'visible_to' => null, // Visible to all parties dealing with vessel
            ]);

            event(new LPRUploaded($lpr, $vessel, $user));

            return $lpr;
        });
    }
}

