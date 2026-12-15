<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\GiftCard;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class GiftCardController extends Controller
{
    public function purchase(Request $request)
    {
        $data = $request->validate([
            'amount' => ['required', 'numeric', 'min:25'],
            'purchaser_email' => ['required', 'email'],
            'recipient_name' => ['nullable', 'string'],
            'dedication' => ['nullable', 'string', 'max:500'],
        ]);

        $code = 'ALIS-'.strtoupper(Str::random(8));

        $card = GiftCard::query()->create([
            'code' => $code,
            'amount' => $data['amount'],
            'balance' => $data['amount'],
            'recipient_name' => $data['recipient_name'] ?? null,
            'dedication' => $data['dedication'] ?? null,
            'purchaser_email' => $data['purchaser_email'],
            'status' => 'pending_payment',
        ]);

        return response()->json([
            'gift_card' => $card,
            'message' => 'Gift card created. Complete payment verification to activate.',
        ], 201);
    }

    public function validateCode(Request $request)
    {
        $data = $request->validate(['code' => ['required', 'string']]);

        $card = GiftCard::query()->where('code', strtoupper(trim($data['code'])))->first();

        if (! $card || $card->status !== 'active' || $card->balance <= 0) {
            return response()->json(['valid' => false], 422);
        }

        return ['valid' => true, 'balance' => $card->balance];
    }
}