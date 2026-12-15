<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;

class ServiceAdminController extends Controller
{
    public function index()
    {
        return Service::query()->with('category')->orderBy('name_en')->get();
    }

    public function update(Request $request, Service $service)
    {
        $data = $request->validate([
            'price_regular' => ['sometimes', 'numeric', 'min:0'],
            'price_promo' => ['sometimes', 'nullable', 'numeric', 'min:0'],
            'is_published' => ['sometimes', 'boolean'],
            'is_active' => ['sometimes', 'boolean'],
            'description_en' => ['sometimes', 'nullable', 'string'],
            'description_es' => ['sometimes', 'nullable', 'string'],
        ]);

        $service->update($data);

        return $service->fresh('category');
    }
}