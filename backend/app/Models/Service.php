<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Service extends Model
{
    protected $fillable = [
        'service_category_id', 'slug', 'name_en', 'name_es',
        'description_en', 'description_es', 'benefits_en', 'benefits_es',
        'contraindications_en', 'contraindications_es', 'recommendations_en', 'recommendations_es',
        'duration_minutes', 'buffer_minutes', 'price_regular', 'price_promo', 'image_url',
        'is_active', 'is_published', 'requires_owner_approval',
    ];

    protected function casts(): array
    {
        return [
            'price_regular' => 'decimal:2',
            'price_promo' => 'decimal:2',
            'is_active' => 'boolean',
            'is_published' => 'boolean',
            'requires_owner_approval' => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(ServiceCategory::class, 'service_category_id');
    }
}