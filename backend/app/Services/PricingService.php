<?php

namespace App\Services;

use App\Models\Coupon;
use App\Models\Service;

class PricingService
{
    public function resolveServicePrice(Service $service): float
    {
        return (float) ($service->price_promo ?? $service->price_regular);
    }

    public function applyCoupon(?string $code, float $subtotal): array
    {
        if (! $code) {
            return ['subtotal' => $subtotal, 'discount' => 0.0, 'total' => $subtotal, 'coupon' => null];
        }

        $coupon = Coupon::query()
            ->where('code', strtoupper(trim($code)))
            ->where('is_active', true)
            ->first();

        if (! $coupon || ! $this->couponIsValid($coupon)) {
            return ['subtotal' => $subtotal, 'discount' => 0.0, 'total' => $subtotal, 'coupon' => null, 'error' => 'invalid_coupon'];
        }

        $discount = match ($coupon->type) {
            'percent' => round($subtotal * ((float) $coupon->value / 100), 2),
            'fixed' => min((float) $coupon->value, $subtotal),
            default => 0.0,
        };

        return [
            'subtotal' => $subtotal,
            'discount' => $discount,
            'total' => max(0, $subtotal - $discount),
            'coupon' => $coupon,
        ];
    }

    private function couponIsValid(Coupon $coupon): bool
    {
        $now = now();

        if ($coupon->starts_at && $now->lt($coupon->starts_at)) {
            return false;
        }

        if ($coupon->ends_at && $now->gt($coupon->ends_at)) {
            return false;
        }

        if ($coupon->max_uses !== null && $coupon->used_count >= $coupon->max_uses) {
            return false;
        }

        return true;
    }
}