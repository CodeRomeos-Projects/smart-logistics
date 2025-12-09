<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Connection extends Model
{
    protected $fillable = [
        'company_id',
        'connected_company_id',
        'connection_type',
        'status',
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function connectedCompany(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'connected_company_id');
    }
}
