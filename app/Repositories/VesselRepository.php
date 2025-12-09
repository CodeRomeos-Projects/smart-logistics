<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Vessel;
use Illuminate\Database\Eloquent\Collection;

class VesselRepository
{
    public function search(string $query, int $limit = 10): Collection
    {
        return Vessel::where('name', 'like', "%{$query}%")
            ->limit($limit)
            ->get();
    }

    public function findOrCreate(string $name, array $attributes = []): Vessel
    {
        return Vessel::firstOrCreate(
            ['name' => $name],
            array_merge(['name' => $name], $attributes)
        );
    }

    public function getAll(): Collection
    {
        return Vessel::orderBy('name')->get();
    }
}

