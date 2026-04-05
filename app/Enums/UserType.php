<?php

declare(strict_types=1);

namespace App\Enums;

enum UserType: string
{
    case EndUser = 'end_user';
    case Trader = 'trader';
    case Gpgo = 'gpgo';

    public function label(): string
    {
        return match ($this) {
            self::EndUser => 'End user',
            self::Trader => 'Trader',
            self::Gpgo => 'GPGO',
        };
    }

    public static function tryFromMixed(string|\BackedEnum|null $value): self
    {
        if ($value instanceof self) {
            return $value;
        }

        if ($value === null || $value === '') {
            return self::EndUser;
        }

        return self::tryFrom($value) ?? self::EndUser;
    }
}
