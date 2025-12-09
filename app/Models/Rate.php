<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Rate extends Model
{
    protected $fillable = [
        'deal_id',
        'company_id',
        'rate_type',
        'rate_per_mt',
        'quantity_mt',
        'total_amount',
        'created_by',
    ];

    protected $casts = [
        'rate_per_mt' => 'decimal:2',
        'quantity_mt' => 'decimal:2',
        'total_amount' => 'decimal:2',
    ];

    public function deal(): BelongsTo
    {
        return $this->belongsTo(Deal::class);
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
