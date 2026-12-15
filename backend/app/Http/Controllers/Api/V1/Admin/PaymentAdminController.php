<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\PaymentProof;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PaymentAdminController extends Controller
{
    public function index(Request $request)
    {
        $query = Payment::query()->with(['appointment.client', 'appointment.service', 'proofs'])->orderByDesc('created_at');

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        return $query->paginate(50);
    }

    public function update(Request $request, Payment $payment)
    {
        $data = $request->validate([
            'status' => ['required', 'in:pending,pay_at_venue,verified,rejected,refunded'],
            'admin_notes' => ['nullable', 'string'],
        ]);

        $payment->fill($data);

        if ($data['status'] === 'verified') {
            $payment->verified_by = $request->user()->id;
            $payment->verified_at = now();
            $payment->appointment?->update(['status' => 'confirmed']);
        }

        $payment->save();

        return $payment->fresh(['appointment', 'proofs']);
    }

    public function uploadProof(Request $request, Payment $payment)
    {
        $request->validate([
            'proof' => ['required', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:5120'],
        ]);

        $file = $request->file('proof');
        $path = $file->store('payment-proofs', 'local');

        PaymentProof::query()->create([
            'payment_id' => $payment->id,
            'path' => $path,
            'original_name' => $file->getClientOriginalName(),
        ]);

        $payment->update(['status' => 'pending']);

        return $payment->fresh('proofs');
    }
}