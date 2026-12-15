<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Services\BookingSlotService;
use Carbon\Carbon;
use Illuminate\Http\Request;

class AvailabilityController extends Controller
{
    public function __construct(private BookingSlotService $slots) {}

    public function index(Request $request)
    {
        $validated = $request->validate([
            'service_slug' => ['required', 'string'],
            'date' => ['required', 'date'],
        ]);

        $service = Service::query()
            ->where('slug', $validated['service_slug'])
            ->where('is_active', true)
            ->firstOrFail();

        $date = Carbon::parse($validated['date'], 'America/New_York');

        return [
            'service_slug' => $service->slug,
            'date' => $date->format('Y-m-d'),
            'slots' => $this->slots->getAvailableSlots($service, $date),
            'timezone' => 'America/New_York',
        ];
    }
}