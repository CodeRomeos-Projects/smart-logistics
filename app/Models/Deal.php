<?php

declare(strict_types=1);

namespace App\Models;

use App\Models\Concerns\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Deal extends Model
{
    use HasUuid, SoftDeletes;

    protected $fillable = [
        'uuid',
        'truck_number',
        'vessel_id',
        'creator_id',
        'creator_company_id',
        'buyer_id',
        'buyer_company_id',
        'seller_id',
        'seller_company_id',
        'sharing_status',
        'confirmation_status',
        'lr_number',
        'remarks',
        'loading_number',
        'parent_deal_id',
        'cancelled_at',
    ];

    protected $casts = [
        'cancelled_at' => 'datetime',
    ];

    public function vessel(): BelongsTo
    {
        return $this->belongsTo(Vessel::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creator_id');
    }

    public function buyer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'buyer_id');
    }

    public function seller(): BelongsTo
    {
        return $this->belongsTo(User::class, 'seller_id');
    }

    public function creatorCompany(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'creator_company_id');
    }

    public function buyerCompany(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'buyer_company_id');
    }

    public function sellerCompany(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'seller_company_id');
    }

    public function chain(): HasMany
    {
        return $this->hasMany(DealChain::class);
    }

    public function parentDeal(): BelongsTo
    {
        return $this->belongsTo(Deal::class, 'parent_deal_id');
    }

    public function childDeals(): HasMany
    {
        return $this->hasMany(Deal::class, 'parent_deal_id');
    }

    public function documents(): HasMany
    {
        return $this->hasMany(Document::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    public function rates(): HasMany
    {
        return $this->hasMany(Rate::class);
    }
}
