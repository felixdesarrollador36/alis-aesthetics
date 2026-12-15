<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Package extends Model
{
    protected $fillable = [
        'slug', 'name_en', 'name_es', 'sessions_count', 'price_regular', 'price_promo', 'is_published',
    ];

    protected function casts(): array
    {
        return [
            'price_regular' => 'decimal:2',
            'price_promo' => 'decimal:2',
            'is_published' => 'boolean',
        ];
    }
}