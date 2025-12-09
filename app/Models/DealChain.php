<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DealChain extends Model
{
    protected $table = 'deal_chain';

    protected $fillable = [
        'deal_id',
        'company_id',
        'position_in_chain',
        'buyer_company_id',
        'seller_company_id',
        'visible_to_buyer',
        'visible_to_seller',
    ];

    protected $casts = [
        'visible_to_buyer' => 'boolean',
        'visible_to_seller' => 'boolean',
    ];

    public function deal(): BelongsTo
    {
        return $this->belongsTo(Deal::class);
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function buyerCompany(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'buyer_company_id');
    }

    public function sellerCompany(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'seller_company_id');
    }
}
