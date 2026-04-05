<?php

declare(strict_types=1);

namespace App\Models;

use App\Models\Concerns\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Vessel extends Model
{
    use HasUuid;

    protected $fillable = [
        'uuid',
        'name',
        'arrival_date',
        'port',
        'unloading_location',
        'total_capacity',
        'status',
        'created_by',
    ];

    protected $casts = [
        'arrival_date' => 'date',
    ];

    protected $hidden = [
        'id',
    ];

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function deals(): HasMany
    {
        return $this->hasMany(Deal::class);
    }

    public function documents(): HasMany
    {
        return $this->hasMany(Document::class);
    }

    public function stock(): HasMany
    {
        return $this->hasMany(Stock::class);
    }
}
