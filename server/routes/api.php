<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\GenderController;
use App\Http\Controllers\Api\UserController;

// Auth routes (public)
Route::prefix('auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/me', [AuthController::class, 'me']);
    });
});

// Protected routes
Route::middleware('auth:sanctum')->group(function () {

    // Gender routes
    Route::prefix('gender')->group(function () {
        Route::get('/loadGenders', [GenderController::class, 'loadGenders']);
        Route::post('/storeGender', [GenderController::class, 'storeGender']);
        Route::get('/getGender/{gender}', [GenderController::class, 'getGender']);
        Route::put('/updateGender/{gender}', [GenderController::class, 'updateGender']);
        Route::put('/destroyGender/{gender}', [GenderController::class, 'destroyGender']);
    });

    // User routes
    Route::prefix('user')->group(function () {
        Route::get('/loadUsers', [UserController::class, 'loadUsers']);
        Route::post('/storeUser', [UserController::class, 'storeUser']);
        Route::post('/updateUser/{user}', [UserController::class, 'updateUser']);
        Route::put('/destroyUser/{user}', [UserController::class, 'destroyUser']);
    });
});
