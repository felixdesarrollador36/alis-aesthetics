<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GiftCard extends Model
{
    protected $fillable = [
        'code', 'amount', 'balance', 'recipient_name', 'dedication', 'purchaser_email', 'status', 'redeemed_at',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'balance' => 'decimal:2',
            'redeemed_at' => 'datetime',
        ];
    }
}