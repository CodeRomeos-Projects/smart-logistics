<?php

declare(strict_types=1);

namespace App\Models;

use App\Models\Concerns\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class NetworkPost extends Model
{
    use HasUuid, SoftDeletes;

    protected $fillable = [
        'uuid',
        'user_id',
        'company_id',
        'content',
        'image_paths',
        'likes_count',
        'comments_count',
        'shares_count',
    ];

    protected $casts = [
        'image_paths' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function interactions(): HasMany
    {
        return $this->hasMany(NetworkPostInteraction::class, 'post_id');
    }

    public function likes(): HasMany
    {
        return $this->interactions()->where('interaction_type', 'like');
    }

    public function comments(): HasMany
    {
        return $this->interactions()->where('interaction_type', 'comment');
    }

    public function shares(): HasMany
    {
        return $this->interactions()->where('interaction_type', 'share');
    }
}
