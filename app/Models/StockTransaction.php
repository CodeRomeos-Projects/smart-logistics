<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StockTransaction extends Model
{
    protected $fillable = [
        'vessel_id',
        'company_id',
        'party_company_id',
        'transaction_type',
        'quantity',
        'rate_per_mt',
        'total_amount',
        'date',
        'created_by',
    ];

    protected $casts = [
        'quantity' => 'decimal:2',
        'rate_per_mt' => 'decimal:2',
        'total_amount' => 'decimal:2',
        'date' => 'date',
    ];

    public function vessel(): BelongsTo
    {
        return $this->belongsTo(Vessel::class);
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function partyCompany(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'party_company_id');
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
