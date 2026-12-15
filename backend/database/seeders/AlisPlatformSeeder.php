<?php

namespace Database\Seeders;

use App\Models\BusinessHour;
use App\Models\Faq;
use App\Models\LandingPage;
use App\Models\Package;
use App\Models\Service;
use App\Models\ServiceCategory;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AlisPlatformSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'admin@alisaestheticscenter.com'],
            [
                'name' => 'Alissa Aquino',
                'password' => Hash::make('ChangeMe123!'),
                'role' => 'admin',
            ]
        );

        Setting::query()->updateOrCreate(['key' => 'hours_display_note'], ['value' => ['text' => 'Hours are configurable in the admin panel. Confirm before publishing.']]);
        Setting::query()->updateOrCreate(['key' => 'payment_methods'], ['value' => [
            ['code' => 'zelle', 'label' => 'Zelle', 'instructions' => 'Owner will provide Zelle details in admin settings.'],
            ['code' => 'cash_app', 'label' => 'Cash App', 'instructions' => 'Owner will provide Cash App $cashtag in admin settings.'],
            ['code' => 'cash', 'label' => 'Cash', 'instructions' => 'Pay at your appointment.'],
        ]]);

        $categories = [
            ['slug' => 'facial-treatments', 'name_en' => 'Facial Treatments', 'name_es' => 'Tratamientos Faciales', 'sort' => 1],
            ['slug' => 'body-treatments', 'name_en' => 'Body Treatments', 'name_es' => 'Tratamientos Corporales', 'sort' => 2],
            ['slug' => 'waxing-brow', 'name_en' => 'Waxing and Brow Services', 'name_es' => 'Depilación y Cejas', 'sort' => 3],
            ['slug' => 'complementary', 'name_en' => 'Complementary Treatments', 'name_es' => 'Tratamientos Complementarios', 'sort' => 4],
        ];

        $categoryIds = [];
        foreach ($categories as $cat) {
            $model = ServiceCategory::query()->updateOrCreate(
                ['slug' => $cat['slug']],
                [
                    'name_en' => $cat['name_en'],
                    'name_es' => $cat['name_es'],
                    'description_en' => null,
                    'description_es' => null,
                    'sort_order' => $cat['sort'],
                    'is_active' => true,
                ]
            );
            $categoryIds[$cat['slug']] = $model->id;
        }

        $services = [
            ['slug' => 'euro-facial', 'cat' => 'facial-treatments', 'en' => 'Euro Facial', 'es' => 'Facial Europeo', 'price' => 70, 'mins' => 50],
            ['slug' => 'deep-cleansing', 'cat' => 'facial-treatments', 'en' => 'Deep Cleansing Facial', 'es' => 'Facial de Limpieza Profunda', 'price' => 110, 'mins' => 80],
            ['slug' => 'detox-facial', 'cat' => 'facial-treatments', 'en' => 'Detox Facial', 'es' => 'Facial Detox', 'price' => 120, 'mins' => 80],
            ['slug' => 'anti-ageing-facial', 'cat' => 'facial-treatments', 'en' => 'Anti-Ageing Facial', 'es' => 'Facial Antiedad', 'price' => 120, 'mins' => 80],
            ['slug' => 'acne-prone-skin-facial', 'cat' => 'facial-treatments', 'en' => 'Acne-Prone Skin Facial', 'es' => 'Facial para Piel con Acné', 'price' => 135, 'mins' => 80],
            ['slug' => 'rosacea-calming-facial', 'cat' => 'facial-treatments', 'en' => 'Rosacea-Calming Facial', 'es' => 'Facial Calmante para Rosácea', 'price' => 90, 'mins' => 80],
            ['slug' => 'microdermabrasion-facial', 'cat' => 'facial-treatments', 'en' => 'Microdermabrasion Facial', 'es' => 'Facial con Microdermoabrasión', 'price' => 150, 'mins' => 80],
            ['slug' => 'radiofrequency-facial', 'cat' => 'facial-treatments', 'en' => 'Radiofrequency Facial', 'es' => 'Facial con Radiofrecuencia', 'price' => 95, 'mins' => 80],
            ['slug' => 'dermaplaning', 'cat' => 'facial-treatments', 'en' => 'Dermaplaning Facial', 'es' => 'Facial con Dermaplaning', 'price' => 110, 'mins' => 80],
            ['slug' => 'chemical-peel', 'cat' => 'facial-treatments', 'en' => 'Chemical Peel', 'es' => 'Peeling Químico', 'price' => 110, 'mins' => 50],
            ['slug' => 'back-acne-treatment', 'cat' => 'body-treatments', 'en' => 'Back Acne Treatment', 'es' => 'Tratamiento de Acné en Espalda', 'price' => 150, 'mins' => 90],
            ['slug' => 'vajacial', 'cat' => 'body-treatments', 'en' => 'Vajacial', 'es' => 'Vajacial', 'price' => 95, 'mins' => 60],
            ['slug' => 'brazilian-wax', 'cat' => 'waxing-brow', 'en' => 'Brazilian Wax', 'es' => 'Depilación Brasileña', 'price' => 75, 'mins' => 60],
            ['slug' => 'cavitation', 'cat' => 'body-treatments', 'en' => 'Cavitation', 'es' => 'Cavitación', 'price' => 0, 'mins' => 60, 'inactive' => true],
            ['slug' => 'endermotherapy', 'cat' => 'body-treatments', 'en' => 'Endermotherapy', 'es' => 'Endermoterapia', 'price' => 0, 'mins' => 60, 'inactive' => true],
            ['slug' => 'microneedling', 'cat' => 'facial-treatments', 'en' => 'Microneedling', 'es' => 'Microneedling', 'price' => 0, 'mins' => 60, 'inactive' => true],
        ];

        foreach ($services as $svc) {
            $inactive = $svc['inactive'] ?? false;
            Service::query()->updateOrCreate(
                ['slug' => $svc['slug']],
                [
                    'service_category_id' => $categoryIds[$svc['cat']],
                    'name_en' => $svc['en'],
                    'name_es' => $svc['es'],
                    'description_en' => $inactive
                        ? 'Unavailable until owner confirms professional and regulatory requirements.'
                        : 'Catalog entry pending final editorial approval from Alis Aesthetics Center.',
                    'description_es' => $inactive
                        ? 'No disponible hasta que la propietaria confirme requisitos profesionales y regulatorios.'
                        : 'Entrada de catálogo pendiente de aprobación editorial final.',
                    'duration_minutes' => $svc['mins'],
                    'buffer_minutes' => 15,
                    'price_regular' => $svc['price'],
                    'price_promo' => null,
                    'is_active' => ! $inactive,
                    'is_published' => ! $inactive,
                    'requires_owner_approval' => true,
                ]
            );
        }

        Package::query()->updateOrCreate(
            ['slug' => 'corporate-euro-facial-5'],
            [
                'name_en' => 'Corporate Gift — 5 Euro Facials',
                'name_es' => 'Regalo Corporativo — 5 Faciales Europeos',
                'sessions_count' => 5,
                'price_regular' => 350,
                'price_promo' => null,
                'is_published' => false,
            ]
        );

        foreach (['euro-facial', 'deep-cleansing', 'detox-facial', 'dermaplaning', 'brazilian-wax', 'gift-card'] as $slug) {
            $service = $slug === 'gift-card' ? null : Service::query()->where('slug', $slug)->first();

            LandingPage::query()->updateOrCreate(
                ['slug' => $slug],
                [
                    'service_id' => $service?->id,
                    'is_published' => true,
                    'content' => [
                        'headline_en' => $service?->name_en ?? 'Gift Card',
                        'headline_es' => $service?->name_es ?? 'Tarjeta de Regalo',
                        'hero_subtitle_en' => 'Your Best Version Starts Here',
                        'hero_subtitle_es' => 'Tu mejor versión comienza aquí',
                        'cta_en' => 'Book Your Appointment',
                        'cta_es' => 'Reserva tu cita',
                    ],
                ]
            );
        }

        foreach (range(1, 5) as $weekday) {
            BusinessHour::query()->updateOrCreate(
                ['weekday' => $weekday],
                [
                    'opens_at' => '10:00:00',
                    'closes_at' => '18:00:00',
                    'is_closed' => in_array($weekday, [0, 6], true),
                ]
            );
        }
        BusinessHour::query()->updateOrCreate(['weekday' => 0], ['opens_at' => '00:00:00', 'closes_at' => '00:00:00', 'is_closed' => true]);
        BusinessHour::query()->updateOrCreate(['weekday' => 6], ['opens_at' => '00:00:00', 'closes_at' => '00:00:00', 'is_closed' => true]);

        Faq::query()->updateOrCreate(
            ['question_en' => 'How do I pay with Zelle or Cash App?'],
            [
                'question_es' => '¿Cómo pago con Zelle o Cash App?',
                'answer_en' => 'Select your method at checkout. You can upload your transfer receipt; our team will verify it before confirming payment.',
                'answer_es' => 'Selecciona tu método en el checkout. Puedes subir el comprobante; nuestro equipo lo verificará antes de confirmar el pago.',
                'sort_order' => 1,
                'is_published' => true,
            ]
        );

        Faq::query()->updateOrCreate(
            ['question_en' => 'Are results guaranteed?'],
            [
                'question_es' => '¿Los resultados están garantizados?',
                'answer_en' => 'Individual results vary. We provide personalized professional care; we do not promise guaranteed medical or aesthetic outcomes.',
                'answer_es' => 'Los resultados individuales varían. Ofrecemos atención profesional personalizada; no prometemos resultados médicos o estéticos garantizados.',
                'sort_order' => 2,
                'is_published' => true,
            ]
        );
    }
}