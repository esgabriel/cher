<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SecurityPolicy;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SecurityPolicyController extends Controller
{
    /**
     * Obtener política de seguridad de la compañía del usuario
     */
    public function show(Request $request)
    {
        try {
            $user = $request->auth_user ?? $request->user();

            if (!$user->company) {
                return response()->json([
                    'success' => false,
                    'message' => 'El usuario no pertenece a ninguna compañía',
                ], 404);
            }

            $policy = $user->company->getOrCreateSecurityPolicy();

            return response()->json([
                'success' => true,
                'data' => [
                    'policy' => [
                        'id' => $policy->id,
                        'company_id' => $policy->company_id,
                        'mfa' => $policy->mfa,
                        'remember_device' => $policy->remember_device,
                        'trusted_device_duration_in_days' => $policy->trusted_device_duration_in_days,
                        'block_new_device' => $policy->block_new_device,
                        'password_policy' => $policy->getPasswordPolicy(),
                        'created_at' => $policy->created_at,
                        'updated_at' => $policy->updated_at,
                    ],
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al obtener política de seguridad',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Actualizar política de seguridad (solo admin)
     */
    public function update(Request $request)
    {
        try {
            $user = $request->auth_user ?? $request->user();

            // Verificar que sea admin
            if (!$user->isAdmin()) {
                return response()->json([
                    'success' => false,
                    'message' => 'No tienes permisos para actualizar la política de seguridad',
                ], 403);
            }

            if (!$user->company) {
                return response()->json([
                    'success' => false,
                    'message' => 'El usuario no pertenece a ninguna compañía',
                ], 404);
            }

            $validator = Validator::make($request->all(), [
                'mfa' => 'sometimes|boolean',
                'remember_device' => 'sometimes|boolean',
                'trusted_device_duration_in_days' => 'sometimes|integer|min:1|max:365',
                'block_new_device' => 'sometimes|boolean',
                'password_policy' => 'sometimes|array',
                'password_policy.min_length' => 'sometimes|integer|min:6|max:128',
                'password_policy.require_uppercase' => 'sometimes|boolean',
                'password_policy.require_lowercase' => 'sometimes|boolean',
                'password_policy.require_numbers' => 'sometimes|boolean',
                'password_policy.require_special_chars' => 'sometimes|boolean',
                'password_policy.expiration_days' => 'nullable|integer|min:1|max:365',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Errores de validación',
                    'errors' => $validator->errors()
                ], 422);
            }

            $policy = $user->company->getOrCreateSecurityPolicy();

            // Preparar datos para actualizar
            $updateData = [];

            if ($request->has('mfa')) {
                $updateData['mfa'] = $request->mfa;
            }

            if ($request->has('remember_device')) {
                $updateData['remember_device'] = $request->remember_device;
            }

            if ($request->has('trusted_device_duration_in_days')) {
                $updateData['trusted_device_duration_in_days'] = $request->trusted_device_duration_in_days;
            }

            if ($request->has('block_new_device')) {
                $updateData['block_new_device'] = $request->block_new_device;
            }

            // Actualizar política de contraseña
            if ($request->has('password_policy')) {
                $policy->updatePasswordPolicy($request->password_policy);
            }

            // Actualizar otros campos
            if (!empty($updateData)) {
                $policy->update($updateData);
            }

            // Recargar modelo
            $policy->refresh();

            return response()->json([
                'success' => true,
                'message' => 'Política de seguridad actualizada correctamente',
                'data' => [
                    'policy' => [
                        'id' => $policy->id,
                        'company_id' => $policy->company_id,
                        'mfa' => $policy->mfa,
                        'remember_device' => $policy->remember_device,
                        'trusted_device_duration_in_days' => $policy->trusted_device_duration_in_days,
                        'block_new_device' => $policy->block_new_device,
                        'password_policy' => $policy->getPasswordPolicy(),
                        'updated_at' => $policy->updated_at,
                    ],
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al actualizar política de seguridad',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Validar contraseña contra la política
     */
    public function validatePassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $user = $request->auth_user ?? $request->user();
            $validation = $user->validatePasswordAgainstPolicy($request->password);

            return response()->json([
                'success' => true,
                'data' => [
                    'valid' => $validation['valid'],
                    'errors' => $validation['errors'],
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al validar contraseña',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtener recomendaciones de seguridad
     */
    public function getSecurityRecommendations(Request $request)
    {
        try {
            $user = $request->auth_user ?? $request->user();

            if (!$user->company) {
                return response()->json([
                    'success' => false,
                    'message' => 'El usuario no pertenece a ninguna compañía',
                ], 404);
            }

            $policy = $user->company->getOrCreateSecurityPolicy();
            $recommendations = [];

            // Verificar MFA
            if (!$policy->mfa) {
                $recommendations[] = [
                    'type' => 'warning',
                    'title' => 'Autenticación de dos factores deshabilitada',
                    'description' => 'Habilita MFA para mayor seguridad',
                    'action' => 'enable_mfa',
                ];
            }

            // Verificar bloqueo de dispositivos nuevos
            if (!$policy->block_new_device) {
                $recommendations[] = [
                    'type' => 'info',
                    'title' => 'Dispositivos nuevos no requieren verificación',
                    'description' => 'Considera requerir verificación para dispositivos nuevos',
                    'action' => 'enable_device_verification',
                ];
            }

            // Verificar política de contraseña
            $passwordPolicy = $policy->getPasswordPolicy();
            if ($passwordPolicy['min_length'] < 12) {
                $recommendations[] = [
                    'type' => 'warning',
                    'title' => 'Longitud mínima de contraseña débil',
                    'description' => 'Se recomienda al menos 12 caracteres',
                    'action' => 'increase_password_length',
                ];
            }

            if (!$passwordPolicy['require_special_chars']) {
                $recommendations[] = [
                    'type' => 'info',
                    'title' => 'Caracteres especiales no requeridos',
                    'description' => 'Las contraseñas serán más seguras con caracteres especiales',
                    'action' => 'require_special_chars',
                ];
            }

            // Verificar sesiones activas
            $activeSessions = $user->activeSessions()->count();
            if ($activeSessions > 5) {
                $recommendations[] = [
                    'type' => 'warning',
                    'title' => 'Múltiples sesiones activas',
                    'description' => "Tienes {$activeSessions} sesiones activas. Considera cerrar las que no uses.",
                    'action' => 'review_sessions',
                ];
            }

            return response()->json([
                'success' => true,
                'data' => [
                    'recommendations' => $recommendations,
                    'total' => count($recommendations),
                    'security_score' => $this->calculateSecurityScore($policy, $activeSessions),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al obtener recomendaciones',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Calcular puntaje de seguridad
     */
    private function calculateSecurityScore(SecurityPolicy $policy, int $activeSessions): int
    {
        $score = 0;

        // MFA (+30 puntos)
        if ($policy->mfa) $score += 30;

        // Bloqueo de dispositivos nuevos (+20 puntos)
        if ($policy->block_new_device) $score += 20;

        // Recordar dispositivos configurado (+10 puntos)
        if ($policy->remember_device && $policy->trusted_device_duration_in_days <= 30) {
            $score += 10;
        }

        // Política de contraseña fuerte (+40 puntos)
        $passwordPolicy = $policy->getPasswordPolicy();
        if ($passwordPolicy['min_length'] >= 12) $score += 10;
        if ($passwordPolicy['require_uppercase']) $score += 5;
        if ($passwordPolicy['require_lowercase']) $score += 5;
        if ($passwordPolicy['require_numbers']) $score += 10;
        if ($passwordPolicy['require_special_chars']) $score += 10;

        // Pocas sesiones activas (+10 puntos si <= 3)
        if ($activeSessions <= 3) $score += 10;

        return min($score, 100);
    }
}
