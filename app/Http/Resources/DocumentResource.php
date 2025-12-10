<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DocumentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'document_type' => $this->document_type,
            'file_name' => $this->file_name,
            'file_path' => $this->file_path,
            'file_size' => $this->file_size,
            'mime_type' => $this->mime_type,
            'uploaded_by' => [
                'id' => $this->uploadedBy->id,
                'name' => $this->uploadedBy->name,
            ],
            'uploaded_for_company' => $this->uploadedForCompany ? [
                'id' => $this->uploadedForCompany->id,
                'name' => $this->uploadedForCompany->name,
            ] : null,
            'deal_id' => $this->deal_id,
            'vessel_id' => $this->vessel_id,
            'visible_to' => $this->visible_to,
            'created_at' => $this->created_at,
            'download_url' => $this->file_path ? \Storage::url($this->file_path) : null,
        ];
    }
}
