<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'country', 'city', 'employees_amount'])]
class Dealer extends Model
{
    /**
     * Pivot table relation for Manufacturers.
     */
    public function manufacturers(): BelongsToMany
    {
        return $this->belongsToMany(Manufacturer::class);
    }

    /**
     * Cars that belongs to dealer
     */
    public function cars(): HasMany
    {
        return $this->hasMany(Car::class);
    }
}
