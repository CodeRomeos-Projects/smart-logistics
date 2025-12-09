<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class User extends Authenticatable
{
	/** @use HasFactory<\Database\Factories\UserFactory> */
	use HasFactory, Notifiable;

	/**
	 * The attributes that are mass assignable.
	 *
	 * @var list<string>
	 */
	protected $fillable = [
		'name',
		'email',
		'phone',
		'password',
		'company_id',
		'user_type',
		'last_login_at',
		'login_count',
		'device_info',
	];

	/**
	 * The attributes that should be hidden for serialization.
	 *
	 * @var list<string>
	 */
	protected $hidden = [
		'password',
		'remember_token',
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
		return $this->user_type === 'end_user';
	}

	public function isTrader(): bool
	{
		return $this->user_type === 'trader';
	}

	public function isGPGO(): bool
	{
		return $this->user_type === 'gpgo';
	}
}
