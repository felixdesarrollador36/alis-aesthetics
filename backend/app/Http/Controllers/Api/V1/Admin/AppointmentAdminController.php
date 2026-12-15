<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use Illuminate\Http\Request;

class AppointmentAdminController extends Controller
{
    public function index(Request $request)
    {
        $query = Appointment::query()->with(['client', 'service', 'payments'])->orderByDesc('starts_at');

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        return $query->paginate(50);
    }

    public function update(Request $request, Appointment $appointment)
    {
        $data = $request->validate([
            'status' => ['sometimes', 'in:pending,confirmed,completed,cancelled,no_show'],
            'notes' => ['sometimes', 'nullable', 'string'],
        ]);

        $appointment->update($data);

        return $appointment->fresh(['client', 'service', 'payments']);
    }
}