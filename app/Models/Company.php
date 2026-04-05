<?php

namespace App\Models;

use App\Models\Concerns\GeneratesCompanyPublicKey;
use App\Models\Concerns\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Company extends Model
{
    use GeneratesCompanyPublicKey, HasUuid;

    protected $fillable = [
        'uuid',
        'public_key',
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
        //
    ];

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }

    public function analyticsSnapshots(): HasMany
    {
        return $this->hasMany(AnalyticsSnapshot::class);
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

    public function connections(): HasMany
    {
        return $this->hasMany(Connection::class);
    }

    public function connectedCompanies(): HasMany
    {
        return $this->hasMany(Connection::class, 'connected_company_id');
    }

    public function networkPosts(): HasMany
    {
        return $this->hasMany(NetworkPost::class);
    }

    public function dealsAsBuyer(): HasMany
    {
        return $this->hasMany(Deal::class, 'buyer_company_id');
    }

    public function dealsAsSeller(): HasMany
    {
        return $this->hasMany(Deal::class, 'seller_company_id');
    }
}
