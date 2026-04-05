<?php

declare(strict_types=1);

namespace App\Models;

use App\Models\Concerns\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class CompanyMember extends Model
{
	use HasUuid, SoftDeletes;

	protected $fillable = [
		'uuid',
		'company_id',
		'user_id',
		'role',
		'designation',
		'status',
		'requested_at',
		'approved_at',
		'approved_by',
	];

	protected $casts = [
		'requested_at' => 'datetime',
		'approved_at' => 'datetime',
	];

	protected $hidden = [
		'id',
	];

	public function company(): BelongsTo
	{
		return $this->belongsTo(Company::class);
	}

	public function user(): BelongsTo
	{
		return $this->belongsTo(User::class);
	}

	public function approvedBy(): BelongsTo
	{
		return $this->belongsTo(User::class, 'approved_by');
	}

	public function isPending(): bool
	{
		return $this->status === 'pending';
	}

	public function isApproved(): bool
	{
		return $this->status === 'approved';
	}

	public function isRejected(): bool
	{
		return $this->status === 'rejected';
	}

	public function isAdmin(): bool
	{
		return $this->role === 'admin';
	}
}
