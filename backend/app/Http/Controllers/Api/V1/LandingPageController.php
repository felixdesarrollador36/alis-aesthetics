<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\LandingPage;

class LandingPageController extends Controller
{
    public function show(string $slug)
    {
        return LandingPage::query()
            ->with('service.category')
            ->where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();
    }
}