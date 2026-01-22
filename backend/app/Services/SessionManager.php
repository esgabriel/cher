<?php

namespace App\Services;

use App\Models\User;
use App\Models\UserSession;
use App\Models\SecurityPolicy;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Mail;
use App\Mail\SessionVerificationMail;
use Carbon\Carbon;

class SessionManager
{
    /**
     * Crear una nueva sesión para el usuario
     */
    public function createSession(User $user, $request): UserSession
    {
        $deviceIdentifier = $this->generateDeviceIdentifier($request);
        $securityPolicy = $this->getSecurityPolicy($user);

        // Verificar si es un dispositivo conocido
        $existingSession = UserSession::where('user_id', $user->id)
            ->forDevice($deviceIdentifier)
            ->where('is_trusted', true)
            ->first();

        $isTrustedDevice = $existingSession &&
            $securityPolicy->remember_device &&
            !$existingSession->isExpired();

        // Si block_new_device está activado y no es dispositivo confiable
        $requiresVerification = $securityPolicy->block_new_device && !$isTrustedDevice;

        // Calcular expiración
        $expiresAt = $this->calculateExpiration($securityPolicy, $isTrustedDevice);

        // Crear sesión
        $session = UserSession::create([
            'user_id' => $user->id,
            'session_token' => Str::random(64),
            'device_identifier' => $deviceIdentifier,
            'device_name' => $this->getDeviceName($request),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'is_trusted' => $isTrustedDevice,
            'trusted_at' => $isTrustedDevice ? Carbon::now() : null,
            'last_activity' => Carbon::now(),
            'expires_at' => $expiresAt,
            'requires_verification' => $requiresVerification,
        ]);

        // Enviar código de verificación si es necesario
        if ($requiresVerification) {
            $this->sendVerificationCode($session);
        }

        return $session;
    }

    /**
     * Validar sesión existente
     */
    public function validateSession(string $token, $request): array
    {
        $session = UserSession::where('session_token', $token)->first();

        if (!$session) {
            return [
                'valid' => false,
                'reason' => 'session_not_found',
            ];
        }

        // Verificar si la sesión ha expirado
        if ($session->isExpired()) {
            return [
                'valid' => false,
                'reason' => 'session_expired',
                'session' => $session,
            ];
        }

        // Verificar si requiere verificación
        if ($session->requires_verification && !$session->verified_at) {
            return [
                'valid' => false,
                'reason' => 'requires_verification',
                'session' => $session,
            ];
        }

        // Actualizar última actividad
        $session->updateActivity();

        return [
            'valid' => true,
            'session' => $session,
            'user' => $session->user,
        ];
    }

    /**
     * Enviar código de verificación
     */
    public function sendVerificationCode(UserSession $session): string
    {
        $code = $session->generateVerificationCode();

        // Enviar email usando cola (recomendado para producción)
        if (config('queue.default') !== 'sync') {
            \App\Jobs\SendSessionVerificationEmail::dispatch($session->user, $code, $session);
        } else {
            // Envío directo en desarrollo
            Mail::to($session->user->email)->send(
                new SessionVerificationMail($session->user, $code, $session)
            );
        }

        return $code;
    }

    /**
     * Verificar código de sesión
     */
    public function verifySessionCode(UserSession $session, string $code): bool
    {
        // Verificar intentos máximos
        if ($session->verification_attempts >= 5) {
            $session->delete();
            return false;
        }

        return $session->verifyCode($code);
    }

    /**
     * Marcar dispositivo como confiable
     */
    public function trustDevice(UserSession $session): void
    {
        $securityPolicy = $this->getSecurityPolicy($session->user);

        if ($securityPolicy->remember_device) {
            $days = $securityPolicy->trusted_device_duration_in_days ?? 30;
            $session->trustDevice($days);
        }
    }

    /**
     * Cerrar sesión
     */
    public function destroySession(string $token): bool
    {
        return UserSession::where('session_token', $token)->delete();
    }

    /**
     * Cerrar todas las sesiones de un usuario
     */
    public function destroyAllUserSessions(User $user, ?string $exceptToken = null): int
    {
        $query = UserSession::where('user_id', $user->id);

        if ($exceptToken) {
            $query->where('session_token', '!=', $exceptToken);
        }

        return $query->delete();
    }

    /**
     * Limpiar sesiones expiradas
     */
    public function cleanExpiredSessions(): int
    {
        return UserSession::where('expires_at', '<', Carbon::now())->delete();
    }

    /**
     * Obtener todas las sesiones activas del usuario
     */
    public function getUserActiveSessions(User $user): \Illuminate\Support\Collection
    {
        return UserSession::where('user_id', $user->id)
            ->active()
            ->orderBy('last_activity', 'desc')
            ->get();
    }

    /**
     * Generar identificador único del dispositivo
     */
    private function generateDeviceIdentifier($request): string
    {
        return hash('sha256', $request->userAgent() . $request->ip());
    }

    /**
     * Obtener nombre amigable del dispositivo
     */
    private function getDeviceName($request): string
    {
        $agent = $request->userAgent();

        // Detectar navegador
        if (str_contains($agent, 'Chrome')) return 'Chrome';
        if (str_contains($agent, 'Firefox')) return 'Firefox';
        if (str_contains($agent, 'Safari')) return 'Safari';
        if (str_contains($agent, 'Edge')) return 'Edge';

        return 'Unknown Browser';
    }

    /**
     * Obtener política de seguridad del usuario
     */
    private function getSecurityPolicy(User $user): SecurityPolicy
    {
        // Asumiendo que el usuario tiene una relación con company
        return $user->company->securityPolicy ?? new SecurityPolicy([
            'mfa' => false,
            'remember_device' => true,
            'trusted_device_duration_in_days' => 30,
            'block_new_device' => false,
        ]);
    }

    /**
     * Calcular fecha de expiración
     */
    private function calculateExpiration(SecurityPolicy $policy, bool $isTrusted): Carbon
    {
        if ($isTrusted && $policy->remember_device) {
            $days = $policy->trusted_device_duration_in_days ?? 30;
            return Carbon::now()->addDays($days);
        }

        // Sesión normal: 24 horas
        return Carbon::now()->addHours(24);
    }
}
