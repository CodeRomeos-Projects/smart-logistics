<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Company;
use Illuminate\Database\Eloquent\Collection;

class CompanyRepository
{
    public function findByName(string $name): ?Company
    {
        return Company::where('name', 'like', "%{$name}%")->first();
    }

    public function searchByName(string $query, int $limit = 10): Collection
    {
        return Company::where('name', 'like', "%{$query}%")
            ->limit($limit)
            ->get();
    }

    public function findOrCreateByName(string $name, array $attributes = []): Company
    {
        return Company::firstOrCreate(
            ['name' => $name],
            array_merge(['name' => $name], $attributes)
        );
    }

    public function create(array $data): Company
    {
        return Company::create($data);
    }

    public function update(Company $company, array $data): bool
    {
        return $company->update($data);
    }

    public function findById(int $id): ?Company
    {
        return Company::find($id);
    }

    public function findByUuid(string $uuid): ?Company
    {
        return Company::query()->where('uuid', $uuid)->first();
    }
}

