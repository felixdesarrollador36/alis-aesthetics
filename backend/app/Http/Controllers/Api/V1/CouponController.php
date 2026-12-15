<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Services\PricingService;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    public function __construct(private PricingService $pricing) {}

    public function validateCode(Request $request)
    {
        $data = $request->validate([
            'code' => ['required', 'string'],
            'subtotal' => ['required', 'numeric', 'min:0'],
        ]);

        $result = $this->pricing->applyCoupon($data['code'], (float) $data['subtotal']);

        if (isset($result['error'])) {
            return response()->json(['valid' => false], 422);
        }

        return [
            'valid' => (bool) $result['coupon'],
            'discount' => $result['discount'],
            'total' => $result['total'],
        ];
    }
}