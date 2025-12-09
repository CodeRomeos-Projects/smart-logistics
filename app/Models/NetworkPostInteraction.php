<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class NetworkPostInteraction extends Model
{
    protected $fillable = [
        'post_id',
        'user_id',
        'interaction_type',
        'comment_text',
    ];

    public function post(): BelongsTo
    {
        return $this->belongsTo(NetworkPost::class, 'post_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
