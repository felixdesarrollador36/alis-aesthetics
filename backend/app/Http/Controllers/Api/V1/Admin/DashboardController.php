<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Client;
use App\Models\Payment;
use App\Models\Service;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        $today = now('America/New_York')->startOfDay();
        $weekStart = $today->copy()->startOfWeek();
        $monthStart = $today->copy()->startOfMonth();

        $revenue = fn ($from) => Payment::query()
            ->where('status', 'verified')
            ->where('verified_at', '>=', $from)
            ->sum('amount');

        $statusCounts = Appointment::query()
            ->select('status', DB::raw('count(*) as total'))
            ->groupBy('status')
            ->pluck('total', 'status');

        $topServices = Appointment::query()
            ->select('service_id', DB::raw('count(*) as total'))
            ->groupBy('service_id')
            ->orderByDesc('total')
            ->limit(5)
            ->with('service:id,name_en')
            ->get();

        return [
            'revenue' => [
                'today' => (float) $revenue($today),
                'week' => (float) $revenue($weekStart),
                'month' => (float) $revenue($monthStart),
            ],
            'appointments' => $statusCounts,
            'clients' => [
                'total' => Client::query()->count(),
                'new_this_month' => Client::query()->where('created_at', '>=', $monthStart)->count(),
            ],
            'top_services' => $topServices,
            'published_services' => Service::query()->where('is_published', true)->count(),
        ];
    }
}