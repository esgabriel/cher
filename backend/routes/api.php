<?php

use App\Http\Controllers\Api\SavedQueryController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DatasetController;
use App\Http\Controllers\Api\DatasetDetailController;
use App\Http\Controllers\Api\SecurityPolicyController;
use App\Http\Controllers\Api\CompanyController;
use App\Http\Controllers\Api\BranchController;
use App\Http\Controllers\Api\EmailVerificationController;

// ========================================
// RUTAS PÚBLICAS (sin autenticación)
// ========================================
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // Rutas de verificación de dispositivo (no requieren autenticación completa)
    Route::post('/send-session-verification', [AuthController::class, 'sendSessionVerification']);
    Route::post('/verify-session', [AuthController::class, 'verifySession']);
});

// ========================================
// RUTAS PROTEGIDAS CON VALIDATE.SESSION
// ========================================
Route::middleware('validate.session')->group(function () {

    // Rutas de autenticación
    Route::prefix('auth')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me', [AuthController::class, 'me']);
        Route::get('/validate-session', [AuthController::class, 'validateSession']);

        // Gestión de sesiones
        Route::get('/sessions', [AuthController::class, 'getActiveSessions']);
        Route::delete('/sessions/{sessionId}', [AuthController::class, 'revokeSession']);
        Route::post('/sessions/revoke-all', [AuthController::class, 'revokeAllSessions']);
    });

    Route::prefix('email')->group(function () {
        Route::post('/send-verification-code', [EmailVerificationController::class, 'sendVerificationCode']);
        Route::post('/verify-email', [EmailVerificationController::class, 'verifyEmail']);
        Route::post('/resend-verification-code', [EmailVerificationController::class, 'resendVerificationCode']);
    });

    // Rutas de Datasets
    Route::prefix('datasets')->group(function () {
        Route::get('/', [DatasetController::class, 'index']);
        Route::post('/', [DatasetController::class, 'store']);
        Route::get('/{id}', [DatasetController::class, 'show']);
        Route::put('/{id}', [DatasetController::class, 'update']);
        Route::delete('/{id}', [DatasetController::class, 'destroy']);
    });

    // Rutas de Dataset Details
    Route::prefix('dataset-details')->group(function () {
        Route::post('/bulk', [DatasetDetailController::class, 'bulkInsert']);
        Route::post('/upsert', [DatasetDetailController::class, 'upsert']);
        Route::post('/search', [DatasetDetailController::class, 'search']);
        Route::get('/dataset/{datasetId}', [DatasetDetailController::class, 'index']);
        Route::delete('/{id}', [DatasetDetailController::class, 'destroy']);
    });

    // Rutas de Búsquedas Guardadas
    Route::prefix('saved-queries')->group(function () {
        Route::get('/', [SavedQueryController::class, 'index']);
        Route::get('/dataset/{datasetId}', [SavedQueryController::class, 'getByDataset']);
        Route::post('/', [SavedQueryController::class, 'store']);
        Route::delete('/{id}', [SavedQueryController::class, 'destroy']);
    });

    // Rutas de Políticas de Seguridad
    Route::prefix('security-policy')->group(function () {
        Route::get('/', [SecurityPolicyController::class, 'show']);
        Route::put('/', [SecurityPolicyController::class, 'update']); // Solo admin
        Route::post('/validate-password', [SecurityPolicyController::class, 'validatePassword']);
        Route::get('/recommendations', [SecurityPolicyController::class, 'getSecurityRecommendations']);
    });

    // Rutas de Compañías
    Route::prefix('companies')->group(function () {
        Route::get('/', [CompanyController::class, 'index']);
        Route::post('/', [CompanyController::class, 'store']);
        Route::get('/{id}', [CompanyController::class, 'show']);
        Route::put('/{id}', [CompanyController::class, 'update']);
        Route::post('/{id}', [CompanyController::class, 'update']); // Para FormData con _method
        Route::delete('/{id}', [CompanyController::class, 'destroy']);
        Route::get('/{id}/users', [CompanyController::class, 'getUsers']);
        Route::get('/{id}/stats', [CompanyController::class, 'getStats']);
    });

    // Rutas de Sucursales
    Route::prefix('branches')->group(function () {
        Route::get('/', [BranchController::class, 'index']);
        Route::post('/', [BranchController::class, 'store']);
        Route::get('/{id}', [BranchController::class, 'show']);
        Route::put('/{id}', [BranchController::class, 'update']);
        Route::delete('/{id}', [BranchController::class, 'destroy']);
        Route::get('/{id}/users', [BranchController::class, 'getUsers']);
        Route::post('/{id}/users', [BranchController::class, 'assignUser']);
        Route::delete('/{id}/users', [BranchController::class, 'removeUser']);
        Route::post('/{id}/users/multiple', [BranchController::class, 'assignMultipleUsers']);
    });

    Route::prefix('users')->group(function () {
        Route::get('/', [UserController::class, 'index']);
        Route::post('/', [UserController::class, 'store']);
        Route::get('/{id}', [UserController::class, 'show']);
        Route::put('/{id}', [UserController::class, 'update']);
        Route::delete('/{id}', [UserController::class, 'destroy']);
        Route::get('/{id}/branches', [UserController::class, 'getUserBranches']);
        Route::post('/{id}/branches', [UserController::class, 'assignBranches']);
        Route::delete('/{id}/branches/{branchId}', [UserController::class, 'removeBranch']);
    });

});
