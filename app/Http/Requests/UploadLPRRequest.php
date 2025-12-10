<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UploadLPRRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Check if user is GPGO - will be handled by middleware
        return true;
    }

    public function rules(): array
    {
        return [
            'vessel_id' => 'required|exists:vessels,id',
            'file' => 'required|file|mimes:pdf|max:10240',
        ];
    }
}
