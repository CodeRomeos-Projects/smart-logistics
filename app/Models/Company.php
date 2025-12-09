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
        'registration_type',
        'verification_status',
        'verification_document_path',
        'admin_user_id',
        'created_by',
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

    public function members(): HasMany
    {
        return $this->hasMany(CompanyMember::class);
    }

    public function admin(): BelongsTo
    {
        return $this->belongsTo(User::class, 'admin_user_id');
    }

    public function pendingMembers(): HasMany
    {
        return $this->hasMany(CompanyMember::class)->where('status', 'pending');
    }

    public function approvedMembers(): HasMany
    {
        return $this->hasMany(CompanyMember::class)->where('status', 'approved');
    }

    public function ownershipTransfers(): HasMany
    {
        return $this->hasMany(CompanyOwnershipTransfer::class);
    }

    public function hasAdmin(): bool
    {
        return $this->admin_user_id !== null;
    }
}
