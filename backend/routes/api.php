<?php

use App\Http\Controllers\Api\V1\Admin\AppointmentAdminController;
use App\Http\Controllers\Api\V1\Admin\AuthController;
use App\Http\Controllers\Api\V1\Admin\DashboardController;
use App\Http\Controllers\Api\V1\Admin\PaymentAdminController;
use App\Http\Controllers\Api\V1\Admin\ServiceAdminController;
use App\Http\Controllers\Api\V1\AppointmentController;
use App\Http\Controllers\Api\V1\AvailabilityController;
use App\Http\Controllers\Api\V1\BusinessController;
use App\Http\Controllers\Api\V1\CouponController;
use App\Http\Controllers\Api\V1\GiftCardController;
use App\Http\Controllers\Api\V1\LandingPageController;
use App\Http\Controllers\Api\V1\ServiceController;
use Illuminate\Support\Facades\Route;

Route::get('/business', [BusinessController::class, 'show']);

Route::get('/categories', [ServiceController::class, 'categories']);
Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/{slug}', [ServiceController::class, 'show']);

Route::get('/landing-pages/{slug}', [LandingPageController::class, 'show']);

Route::get('/availability', [AvailabilityController::class, 'index']);
Route::post('/appointments', [AppointmentController::class, 'store']);

Route::post('/coupons/validate', [CouponController::class, 'validateCode']);

Route::post('/gift-cards/purchase', [GiftCardController::class, 'purchase']);
Route::post('/gift-cards/validate', [GiftCardController::class, 'validateCode']);

Route::prefix('admin')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::get('/dashboard', [DashboardController::class, 'index']);

        Route::get('/appointments', [AppointmentAdminController::class, 'index']);
        Route::patch('/appointments/{appointment}', [AppointmentAdminController::class, 'update']);

        Route::get('/services', [ServiceAdminController::class, 'index']);
        Route::patch('/services/{service}', [ServiceAdminController::class, 'update']);

        Route::get('/payments', [PaymentAdminController::class, 'index']);
        Route::patch('/payments/{payment}', [PaymentAdminController::class, 'update']);
        Route::post('/payments/{payment}/proof', [PaymentAdminController::class, 'uploadProof']);
    });
});