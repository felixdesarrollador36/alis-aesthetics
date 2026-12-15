<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\BusinessHour;
use App\Models\Faq;
use App\Models\GalleryItem;
use App\Models\Promotion;
use App\Models\Setting;
use App\Models\Testimonial;

class BusinessController extends Controller
{
    public function show()
    {
        return response()->json([
            'business' => [
                'name' => 'Alis Aesthetics Center',
                'owner' => 'Alissa Aquino',
                'tagline' => 'Your Best Version Starts Here',
                'address' => '1018 W Hillsborough Ave, Tampa, FL 33603, USA',
                'location_note' => 'Inside Hair Bar Experts',
                'phone' => '+18132606055',
                'whatsapp' => '+18132606055',
                'email' => 'Alisaestheticscenter@gmail.com',
                'instagram' => '@alisaestheticscenter',
                'facebook' => 'Alis Aesthetics Center',
                'currency' => 'USD',
                'timezone' => 'America/New_York',
            ],
            'hours' => BusinessHour::query()->orderBy('weekday')->get(),
            'hours_note' => Setting::getValue('hours_display_note', 'Schedule configured in admin — confirm with owner before publishing.'),
            'promotions' => Promotion::query()->where('is_published', true)->get(),
            'testimonials' => Testimonial::query()->where('is_published', true)->where('is_verified', true)->get(),
            'faqs' => Faq::query()->where('is_published', true)->orderBy('sort_order')->get(),
            'gallery' => GalleryItem::query()->where('is_published', true)->orderBy('sort_order')->get(),
            'integrations' => [
                'meta_pixel_id' => Setting::getValue('meta_pixel_id'),
                'ga4_measurement_id' => Setting::getValue('ga4_measurement_id'),
            ],
            'payment_methods' => Setting::getValue('payment_methods', [
                ['code' => 'zelle', 'label' => 'Zelle', 'instructions' => 'Pending owner configuration'],
                ['code' => 'cash_app', 'label' => 'Cash App', 'instructions' => 'Pending owner configuration'],
                ['code' => 'cash', 'label' => 'Cash', 'instructions' => 'Pay at appointment'],
            ]),
        ]);
    }
}