<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UploadLPRRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'vessel_uuid' => 'required|exists:vessels,uuid',
            'file' => 'required|file|mimes:pdf|max:10240',
        ];
    }
}
