<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Document extends Model
{
    protected $fillable = [
        'deal_id',
        'vessel_id',
        'document_type',
        'uploaded_by',
        'uploaded_for_company_id',
        'file_path',
        'file_name',
        'file_size',
        'mime_type',
        'visible_to',
    ];

    protected $casts = [
        'visible_to' => 'array',
        'file_size' => 'integer',
    ];

    public function deal(): BelongsTo
    {
        return $this->belongsTo(Deal::class);
    }

    public function vessel(): BelongsTo
    {
        return $this->belongsTo(Vessel::class);
    }

    public function uploadedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }

    public function uploadedForCompany(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'uploaded_for_company_id');
    }
}
