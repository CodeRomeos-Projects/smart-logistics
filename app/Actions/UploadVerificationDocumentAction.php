<?php

declare(strict_types=1);

namespace App\Actions;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class UploadVerificationDocumentAction
{
    public function execute(UploadedFile $file, int $companyId): string
    {
        $path = $file->store("companies/{$companyId}/verification", 'public');

        return $path;
    }
}

