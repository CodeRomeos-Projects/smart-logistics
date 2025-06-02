<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Company extends Model
{
    protected $fillable = [
        'name',
        'gst_number',
        'address',
        'city_id',
        'state_id',
        'country_id',
        'postal_code',
        'phone',
        'email',
        'website',
        'company_category_id',
    ];

    protected $casts = [
        'gst_number' => 'nullable',
    ];

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }

    public function companyCategory(): BelongsTo
    {
        return $this->belongsTo(CompanyCategory::class);
    }

    public function country(): BelongsTo
    {
        return $this->belongsTo(Country::class);
    }

    public function state(): BelongsTo
    {
        return $this->belongsTo(State::class);
    }

    public function city(): BelongsTo
    {
        return $this->belongsTo(City::class);
    }
}
