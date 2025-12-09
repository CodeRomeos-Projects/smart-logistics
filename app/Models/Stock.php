<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Stock extends Model
{
    protected $table = 'stock';

    protected $fillable = [
        'vessel_id',
        'company_id',
        'total_quantity',
        'sold_quantity',
        'remaining_quantity',
    ];

    protected $casts = [
        'total_quantity' => 'decimal:2',
        'sold_quantity' => 'decimal:2',
        'remaining_quantity' => 'decimal:2',
    ];

    public function vessel(): BelongsTo
    {
        return $this->belongsTo(Vessel::class);
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(StockTransaction::class);
    }
}
