<?php

declare(strict_types=1);

namespace App\Models\Concerns;

use Illuminate\Support\Str;

trait GeneratesCompanyPublicKey
{
    protected static function bootGeneratesCompanyPublicKey(): void
    {
        static::creating(function (self $model): void {
            if (! empty($model->public_key)) {
                return;
            }
            $model->public_key = static::uniquePublicKey('CMP');
        });
    }

    protected static function uniquePublicKey(string $prefix): string
    {
        do {
            $key = $prefix.'-'.strtoupper(Str::random(8));
        } while (static::query()->where('public_key', $key)->exists());

        return $key;
    }
}
