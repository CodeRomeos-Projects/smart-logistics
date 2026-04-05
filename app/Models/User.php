<?php

namespace App\Models;

use App\Enums\UserType;
use App\Models\Concerns\GeneratesUserPublicKey;
use App\Models\Concerns\HasUuid;
// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class User extends Authenticatable
{
	/** @use HasFactory<\Database\Factories\UserFactory> */
	use GeneratesUserPublicKey, HasFactory, HasUuid, Notifiable;

	/**
	 * The attributes that are mass assignable.
	 *
	 * @var list<string>
	 */
	protected $fillable = [
		'uuid',
		'public_key',
		'name',
		'email',
		'phone',
		'password',
		'company_id',
		'user_type',
		'last_login_at',
		'login_count',
		'device_info',
        'avatar_path',
        'cover_path',
        'headline',
        'bio',
	];

	/**
	 * The attributes that should be hidden for serialization.
	 *
	 * @var list<string>
	 */
	protected $hidden = [
		'password',
		'remember_token',
		'id',
	];

	/**
	 * Get the attributes that should be cast.
	 *
	 * @return array<string, string>
	 */
	protected function casts(): array
	{
		return [
			'phone_verified_at' => 'datetime',
			'email_verified_at' => 'datetime',
			'password' => 'hashed',
			'last_login_at' => 'datetime',
			'device_info' => 'array',
			'user_type' => UserType::class,
		];
	}

	public function company(): BelongsTo
	{
		return $this->belongsTo(Company::class);
	}

	public function companyMember()
	{
		return $this->hasOne(CompanyMember::class);
	}

	public function isAdmin(): bool
	{
		return $this->companyMember?->role === 'admin';
	}

	public function isEndUser(): bool
	{
		return $this->user_type === UserType::EndUser;
	}

	public function isTrader(): bool
	{
		return $this->user_type === UserType::Trader;
	}

	public function isGPGO(): bool
	{
		return $this->user_type === UserType::Gpgo;
	}

    public function followers()
    {
        return $this->belongsToMany(User::class, 'follows', 'following_id', 'follower_id')->withTimestamps();
    }

    public function following()
    {
        return $this->belongsToMany(User::class, 'follows', 'follower_id', 'following_id')->withTimestamps();
    }

    public function isFollowing(User $user): bool
    {
        return $this->following()->where('following_id', $user->id)->exists();
    }
}
