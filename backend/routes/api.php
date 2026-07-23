<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AnalyticsController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BudgetController;
use App\Http\Controllers\Api\ChatbotController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\InvitationController;
use App\Http\Controllers\Api\MarketingController;
use App\Http\Controllers\Api\ScheduleController;
use App\Http\Controllers\Api\VendorController;
use App\Http\Controllers\Api\VenueController;
use Illuminate\Support\Facades\Route;

// Public
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);
Route::get('/venues', [VenueController::class, 'index']);
Route::get('/vendors', [VendorController::class, 'index']);
Route::post('/chatbot/message', [ChatbotController::class, 'message']);

// Authenticated
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);

    Route::get('/dashboard/summary', [DashboardController::class, 'summary']);

    Route::apiResource('events', EventController::class);

    Route::get('/events/{event}/budget', [BudgetController::class, 'show']);
    Route::patch('/events/{event}/budget/{item}', [BudgetController::class, 'updateItem']);

    Route::post('/vendors/{vendor}/reviews', [VendorController::class, 'review']);

    Route::get('/events/{event}/guests', [InvitationController::class, 'guests']);
    Route::post('/events/{event}/guests', [InvitationController::class, 'addGuest']);
    Route::post('/events/{event}/invitations/send', [InvitationController::class, 'send']);
    Route::patch('/guests/{guest}/rsvp', [InvitationController::class, 'rsvp']);

    Route::get('/events/{event}/schedule', [ScheduleController::class, 'index']);
    Route::post('/events/{event}/schedule', [ScheduleController::class, 'store']);

    Route::get('/events/{event}/marketing', [MarketingController::class, 'index']);
    Route::post('/events/{event}/marketing/generate', [MarketingController::class, 'generate']);

    Route::get('/events/{event}/analytics', [AnalyticsController::class, 'show']);
    Route::get('/analytics/overview', [AnalyticsController::class, 'overview']);

    // Admin only
    Route::middleware('is_admin')->prefix('admin')->group(function () {
        Route::get('/stats', [AdminController::class, 'stats']);
        Route::get('/users', [AdminController::class, 'users']);
        Route::patch('/users/{user}/status', [AdminController::class, 'setUserStatus']);
        Route::get('/bookings', [AdminController::class, 'bookings']);
        Route::patch('/bookings/{booking}/status', [AdminController::class, 'reviewBooking']);
    });
});
