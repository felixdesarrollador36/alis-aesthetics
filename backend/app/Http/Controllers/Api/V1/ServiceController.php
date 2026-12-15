<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\ServiceCategory;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function categories()
    {
        return ServiceCategory::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->with(['services' => fn ($q) => $q->where('is_active', true)->where('is_published', true)])
            ->get();
    }

    public function index(Request $request)
    {
        $query = Service::query()->with('category')->where('is_active', true);

        if (! $request->boolean('include_unpublished')) {
            $query->where('is_published', true);
        }

        return $query->orderBy('name_en')->get();
    }

    public function show(string $slug)
    {
        $service = Service::query()
            ->with('category')
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        return $service;
    }
}