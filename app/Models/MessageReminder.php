<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MessageReminder extends Model
{
    protected $fillable = [
        'message_id',
        'user_id',
        'reminder_time',
        'is_triggered',
        'triggered_at',
    ];

    protected $casts = [
        'reminder_time' => 'datetime',
        'is_triggered' => 'boolean',
        'triggered_at' => 'datetime',
    ];

    public function message(): BelongsTo
    {
        return $this->belongsTo(Message::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
