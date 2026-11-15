<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'country'])]
class Manufacturer extends Model
{
    /**
     * Pivot table relation for Dealers.
     */
    public function dealers(): BelongsToMany
    {
        return $this->belongsToMany(Dealer::class);
    }

    /**
     * Cars that belongs to manufacturer.
     */
    public function cars(): HasMany
    {
        return $this->hasMany(Car::class);
    }
}
