<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CompanyCategory extends Model
{
    protected $fillable = [
        'name',
        'description',
    ];

    public function companies(): HasMany
    {
        return $this->hasMany(Company::class);
    }
}
