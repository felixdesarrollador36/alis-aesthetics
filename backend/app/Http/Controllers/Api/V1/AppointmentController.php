<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Client;
use App\Models\Payment;
use App\Models\Service;
use App\Services\BookingSlotService;
use App\Services\PricingService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AppointmentController extends Controller
{
    public function __construct(
        private BookingSlotService $slots,
        private PricingService $pricing,
    ) {}

    public function store(Request $request)
    {
        $data = $request->validate([
            'service_slug' => ['required', 'string'],
            'date' => ['required', 'date'],
            'time' => ['required', 'date_format:H:i'],
            'first_name' => ['required', 'string', 'max:120'],
            'last_name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email'],
            'phone' => ['nullable', 'string', 'max:40'],
            'locale' => ['nullable', 'in:en,es'],
            'marketing_opt_in' => ['boolean'],
            'payment_method' => ['required', 'in:zelle,cash_app,cash,card'],
            'coupon_code' => ['nullable', 'string'],
            'utm_source' => ['nullable', 'string'],
            'utm_medium' => ['nullable', 'string'],
            'utm_campaign' => ['nullable', 'string'],
        ]);

        $service = Service::query()
            ->where('slug', $data['service_slug'])
            ->where('is_active', true)
            ->firstOrFail();

        $date = Carbon::parse($data['date'], 'America/New_York');
        $slots = $this->slots->getAvailableSlots($service, $date);

        if (! in_array($data['time'], $slots, true)) {
            return response()->json(['message' => 'Selected time is not available.'], 422);
        }

        $startsAt = Carbon::parse($data['date'].' '.$data['time'], 'America/New_York');
        $endsAt = $startsAt->copy()->addMinutes($service->duration_minutes);

        $subtotal = $this->pricing->resolveServicePrice($service);
        $priced = $this->pricing->applyCoupon($data['coupon_code'] ?? null, $subtotal);

        if (isset($priced['error'])) {
            return response()->json(['message' => 'Invalid coupon code.'], 422);
        }

        return DB::transaction(function () use ($data, $service, $startsAt, $endsAt, $priced) {
            $overlap = Appointment::query()
                ->whereNotIn('status', ['cancelled'])
                ->where('starts_at', '<', $endsAt)
                ->where('ends_at', '>', $startsAt)
                ->lockForUpdate()
                ->exists();

            if ($overlap) {
                return response()->json(['message' => 'This slot was just booked. Please choose another time.'], 409);
            }

            $client = Client::query()->updateOrCreate(
                ['email' => $data['email']],
                [
                    'first_name' => $data['first_name'],
                    'last_name' => $data['last_name'],
                    'phone' => $data['phone'] ?? null,
                    'locale' => $data['locale'] ?? 'en',
                    'marketing_opt_in' => (bool) ($data['marketing_opt_in'] ?? false),
                ]
            );

            $appointment = Appointment::query()->create([
                'client_id' => $client->id,
                'service_id' => $service->id,
                'starts_at' => $startsAt,
                'ends_at' => $endsAt,
                'status' => 'pending',
                'payment_mode' => 'full',
                'total_amount' => $priced['total'],
                'discount_amount' => $priced['discount'],
                'coupon_code' => $priced['coupon']?->code,
                'utm_source' => $data['utm_source'] ?? null,
                'utm_medium' => $data['utm_medium'] ?? null,
                'utm_campaign' => $data['utm_campaign'] ?? null,
            ]);

            $paymentStatus = $data['payment_method'] === 'cash' ? 'pay_at_venue' : 'pending';

            $payment = Payment::query()->create([
                'appointment_id' => $appointment->id,
                'method' => $data['payment_method'],
                'amount' => $priced['total'],
                'status' => $paymentStatus,
            ]);

            if ($priced['coupon']) {
                $priced['coupon']->increment('used_count');
            }

            return response()->json([
                'appointment' => $appointment->load('service', 'client'),
                'payment' => $payment,
                'message' => $paymentStatus === 'pending'
                    ? 'Appointment reserved. Upload payment proof or await verification.'
                    : 'Appointment reserved. Payment due at visit.',
            ], 201);
        });
    }
}