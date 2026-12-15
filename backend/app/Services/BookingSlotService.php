<?php

namespace App\Services;

use App\Models\Appointment;
use App\Models\BusinessHour;
use App\Models\ScheduleBlock;
use App\Models\ScheduleClosure;
use App\Models\Service;
use Carbon\Carbon;
use Carbon\CarbonInterface;

class BookingSlotService
{
    public function getAvailableSlots(Service $service, CarbonInterface $date, string $timezone = 'America/New_York'): array
    {
        $date = Carbon::parse($date->format('Y-m-d'), $timezone)->startOfDay();

        if ($this->isClosedDay($date)) {
            return [];
        }

        $hours = BusinessHour::query()->where('weekday', $date->dayOfWeek)->first();
        if (! $hours || $hours->is_closed) {
            return [];
        }

        $open = $date->copy()->setTimeFromTimeString($hours->opens_at);
        $close = $date->copy()->setTimeFromTimeString($hours->closes_at);
        $duration = $service->duration_minutes + $service->buffer_minutes;

        $appointments = Appointment::query()
            ->whereDate('starts_at', $date->format('Y-m-d'))
            ->whereNotIn('status', ['cancelled'])
            ->get(['starts_at', 'ends_at']);

        $blocks = ScheduleBlock::query()
            ->whereDate('starts_at', '<=', $date->format('Y-m-d'))
            ->whereDate('ends_at', '>=', $date->format('Y-m-d'))
            ->get(['starts_at', 'ends_at']);

        $slots = [];
        $cursor = $open->copy();

        while ($cursor->copy()->addMinutes($duration)->lte($close)) {
            $slotStart = $cursor->copy();
            $slotEnd = $cursor->copy()->addMinutes($duration);

            if (! $this->overlapsAny($slotStart, $slotEnd, $appointments) && ! $this->overlapsAny($slotStart, $slotEnd, $blocks)) {
                $slots[] = $slotStart->format('H:i');
            }

            $cursor->addMinutes(15);
        }

        return $slots;
    }

    private function isClosedDay(CarbonInterface $date): bool
    {
        return ScheduleClosure::query()
            ->where('starts_on', '<=', $date->format('Y-m-d'))
            ->where('ends_on', '>=', $date->format('Y-m-d'))
            ->exists();
    }

    private function overlapsAny(Carbon $start, Carbon $end, $intervals): bool
    {
        foreach ($intervals as $interval) {
            $otherStart = Carbon::parse($interval->starts_at);
            $otherEnd = Carbon::parse($interval->ends_at);

            if ($start->lt($otherEnd) && $end->gt($otherStart)) {
                return true;
            }
        }

        return false;
    }
}