<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use App\Services\SessionManager;
use Symfony\Component\HttpFoundation\Response;

class ValidateSession
{
    protected SessionManager $sessionManager;

    public function __construct(SessionManager $sessionManager)
    {
        $this->sessionManager = $sessionManager;
    }

    public function handle(Request $request, Closure $next): Response
    {
        // Obtener token del header Authorization
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json([
                'success' => false,
                'message' => 'No se proporcionó token de sesión',
                'code' => 'NO_TOKEN',
            ], 401);
        }

        // Validar sesión
        $validation = $this->sessionManager->validateSession($token, $request);

        if (!$validation['valid']) {
            return $this->handleInvalidSession($validation);
        }

        // Agregar usuario y sesión al request
        $request->merge([
            'auth_user' => $validation['user'],
            'user_session' => $validation['session'],
        ]);

        // Establecer usuario autenticado
        auth()->setUser($validation['user']);

        // Rutas que NO requieren email verificado (whitelist)
        $emailVerificationRoutes = [
            'api/email/send-verification-code',
            'api/email/verify-email',
            'api/email/resend-verification-code',
        ];

        // Verificar si la ruta actual está en la whitelist
        $isEmailVerificationRoute = false;
        foreach ($emailVerificationRoutes as $route) {
            if ($request->is($route)) {
                $isEmailVerificationRoute = true;
                break;
            }
        }

        // Si NO es ruta de verificación Y el email NO está verificado, rechazar
        if (!$isEmailVerificationRoute && !$validation['user']->email_verified_at) {
            return response()->json([
                'success' => false,
                'message' => 'Debes verificar tu email antes de continuar',
                'code' => 'EMAIL_NOT_VERIFIED',
                'data' => [
                    'requires_email_verification' => true,
                ]
            ], 403);
        }

        return $next($request);
    }

    private function handleInvalidSession(array $validation): Response
    {
        $reason = $validation['reason'];

        switch ($reason) {
            case 'session_expired':
                return response()->json([
                    'success' => false,
                    'message' => 'La sesión ha expirado',
                    'code' => 'SESSION_EXPIRED',
                    'data' => [
                        'requires_login' => true,
                    ]
                ], 401);

            case 'requires_verification':
                return response()->json([
                    'success' => false,
                    'message' => 'Se requiere verificación del dispositivo',
                    'code' => 'REQUIRES_VERIFICATION',
                    'data' => [
                        'session_id' => $validation['session']->id,
                        'requires_verification' => true,
                    ]
                ], 403);

            case 'session_not_found':
            default:
                return response()->json([
                    'success' => false,
                    'message' => 'Sesión no válida',
                    'code' => 'INVALID_SESSION',
                    'data' => [
                        'requires_login' => true,
                    ]
                ], 401);
        }
    }
}
