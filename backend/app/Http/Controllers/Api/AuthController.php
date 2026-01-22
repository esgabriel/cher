<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\SessionManager;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    protected SessionManager $sessionManager;

    public function __construct(SessionManager $sessionManager)
    {
        $this->sessionManager = $sessionManager;
    }

    /**
     * Registro de usuario
     */
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'required|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => $request->role,
                'is_validated' => 'pending_start',
            ]);

            // Crear sesión en lugar de token simple
            $session = $this->sessionManager->createSession($user, $request);

            return response()->json([
                'success' => true,
                'message' => 'Usuario registrado exitosamente',
                'data' => [
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'role' => $user->role,
                        'is_validated' => $user->is_validated,
                        'email_verified_at' => $user->email_verified_at,
                    ],
                    'access_token' => $session->session_token,
                    'token_type' => 'Bearer',
                    'requires_verification' => $session->requires_verification,
                    'session' => [
                        'id' => $session->id,
                        'device_name' => $session->device_name,
                        'is_trusted' => $session->is_trusted,
                        'expires_at' => $session->expires_at,
                    ],
                ]
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al registrar usuario',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Inicio de sesión
     */
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Credenciales incorrectas'
            ], 401);
        }

        // Verificar si el usuario ha sido eliminado (soft delete)
        if ($user->deleted_at) {
            return response()->json([
                'success' => false,
                'message' => 'Esta cuenta ha sido desactivada'
            ], 403);
        }

        // Crear sesión en lugar de token simple
        $session = $this->sessionManager->createSession($user, $request);

        return response()->json([
            'success' => true,
            'message' => 'Inicio de sesión exitoso',
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'is_validated' => $user->is_validated,
                    'email_verified_at' => $user->email_verified_at,
                ],
                'access_token' => $session->session_token,
                'token_type' => 'Bearer',
                'requires_verification' => $session->requires_verification,
                'session' => [
                    'id' => $session->id,
                    'device_name' => $session->device_name,
                    'is_trusted' => $session->is_trusted,
                    'expires_at' => $session->expires_at,
                ],
            ]
        ], 200);
    }

    /**
     * Cerrar sesión
     */
    public function logout(Request $request)
    {
        try {
            $token = $request->bearerToken();

            if ($token) {
                // Eliminar sesión de user_sessions
                $this->sessionManager->destroySession($token);
            }

            // También eliminar token de Sanctum si existe
            if ($request->user()) {
                $request->user()->currentAccessToken()?->delete();
            }

            return response()->json([
                'success' => true,
                'message' => 'Sesión cerrada exitosamente'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al cerrar sesión',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtener usuario actual
     */
    public function me(Request $request)
    {
        try {
            // El usuario viene del middleware ValidateSession
            $user = $request->auth_user ?? $request->user();

            return response()->json([
                'success' => true,
                'data' => [
                    'user' => [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'role' => $user->role,
                        'is_validated' => $user->is_validated,
                        'email_verified_at' => $user->email_verified_at,
                        'created_at' => $user->created_at,
                        'updated_at' => $user->updated_at,
                    ]
                ]
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al obtener información del usuario',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Validar sesión actual
     */
    public function validateSession(Request $request)
    {
        try {
            $token = $request->bearerToken();

            if (!$token) {
                return response()->json([
                    'success' => false,
                    'valid' => false,
                    'reason' => 'NO_TOKEN',
                ], 401);
            }

            $validation = $this->sessionManager->validateSession($token, $request);

            if (!$validation['valid']) {
                return response()->json([
                    'success' => false,
                    'valid' => false,
                    'reason' => $validation['reason'],
                ], 401);
            }

            return response()->json([
                'success' => true,
                'valid' => true,
                'data' => [
                    'user' => [
                        'id' => $validation['user']->id,
                        'name' => $validation['user']->name,
                        'email' => $validation['user']->email,
                        'role' => $validation['user']->role,
                        'is_validated' => $validation['user']->is_validated,
                        'email_verified_at' => $validation['user']->email_verified_at,
                    ],
                    'session' => [
                        'expires_at' => $validation['session']->expires_at,
                        'is_trusted' => $validation['session']->is_trusted,
                        'device_name' => $validation['session']->device_name,
                        'last_activity' => $validation['session']->last_activity,
                    ],
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'valid' => false,
                'message' => 'Error al validar sesión',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Enviar código de verificación para nueva sesión/dispositivo
     */
    public function sendSessionVerification(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'session_id' => 'required|exists:user_sessions,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $session = \App\Models\UserSession::findOrFail($request->session_id);

            if ($session->verified_at) {
                return response()->json([
                    'success' => false,
                    'message' => 'La sesión ya está verificada',
                ], 400);
            }

            $this->sessionManager->sendVerificationCode($session);

            return response()->json([
                'success' => true,
                'message' => 'Código de verificación enviado a tu correo electrónico',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al enviar código de verificación',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Verificar código de sesión/dispositivo
     */
    public function verifySession(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'session_id' => 'required|exists:user_sessions,id',
            'code' => 'required|string|size:6',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $session = \App\Models\UserSession::findOrFail($request->session_id);

            $verified = $this->sessionManager->verifySessionCode($session, $request->code);

            if (!$verified) {
                $attemptsLeft = max(0, 5 - $session->verification_attempts);

                if ($attemptsLeft === 0) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Demasiados intentos fallidos. La sesión ha sido eliminada.',
                        'attempts_left' => 0,
                    ], 400);
                }

                return response()->json([
                    'success' => false,
                    'message' => 'Código inválido o expirado',
                    'attempts_left' => $attemptsLeft,
                ], 400);
            }

            // Si el usuario quiere recordar el dispositivo
            if ($request->boolean('remember_device')) {
                $this->sessionManager->trustDevice($session);
            }

            return response()->json([
                'success' => true,
                'message' => 'Dispositivo verificado exitosamente',
                'data' => [
                    'session' => [
                        'verified_at' => $session->verified_at,
                        'is_trusted' => $session->is_trusted,
                        'expires_at' => $session->expires_at,
                    ],
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al verificar código',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtener todas las sesiones activas del usuario
     */
    public function getActiveSessions(Request $request)
    {
        try {
            $user = $request->auth_user ?? $request->user();
            $sessions = $this->sessionManager->getUserActiveSessions($user);
            $currentToken = $request->bearerToken();

            return response()->json([
                'success' => true,
                'data' => [
                    'sessions' => $sessions->map(function ($session) use ($currentToken) {
                        return [
                            'id' => $session->id,
                            'device_name' => $session->device_name,
                            'ip_address' => $session->ip_address,
                            'is_trusted' => $session->is_trusted,
                            'last_activity' => $session->last_activity,
                            'expires_at' => $session->expires_at,
                            'is_current' => $currentToken === $session->session_token,
                            'created_at' => $session->created_at,
                        ];
                    }),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al obtener sesiones activas',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Revocar sesión específica
     */
    public function revokeSession(Request $request, $sessionId)
    {
        try {
            $user = $request->auth_user ?? $request->user();

            $session = \App\Models\UserSession::where('id', $sessionId)
                ->where('user_id', $user->id)
                ->first();

            if (!$session) {
                return response()->json([
                    'success' => false,
                    'message' => 'Sesión no encontrada',
                ], 404);
            }

            $session->delete();

            return response()->json([
                'success' => true,
                'message' => 'Sesión cerrada exitosamente',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al cerrar sesión',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Revocar todas las sesiones excepto la actual
     */
    public function revokeAllSessions(Request $request)
    {
        try {
            $user = $request->auth_user ?? $request->user();
            $currentToken = $request->bearerToken();

            $count = $this->sessionManager->destroyAllUserSessions($user, $currentToken);

            return response()->json([
                'success' => true,
                'message' => $count === 1
                    ? 'Se cerró 1 sesión'
                    : "Se cerraron {$count} sesiones",
                'data' => [
                    'sessions_closed' => $count,
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al cerrar sesiones',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
