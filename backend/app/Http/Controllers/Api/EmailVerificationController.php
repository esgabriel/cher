<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\EmailVerification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\RateLimiter;
use App\Mail\VerificationCodeMail;

class EmailVerificationController extends Controller
{
    /**
     * Enviar código de verificación
     */
    public function sendVerificationCode(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:users,email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Email inválido o no registrado',
                'errors' => $validator->errors()
            ], 422);
        }

        $email = $request->email;

        // Rate limiting: máximo 3 intentos por hora por email
        $key = 'send-verification:' . $email;

        if (RateLimiter::tooManyAttempts($key, 3)) {
            $seconds = RateLimiter::availableIn($key);
            return response()->json([
                'success' => false,
                'message' => 'Demasiados intentos. Intenta en ' . ceil($seconds / 60) . ' minutos.',
            ], 429);
        }

        try {
            $user = User::where('email', $email)->first();

            if ($user->email_verified_at) {
                return response()->json([
                    'success' => false,
                    'message' => 'Este email ya está verificado',
                ], 400);
            }

            // Generar código de 6 dígitos
            $code = str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);

            // AGREGAR ESTOS LOGS
            \Log::info('📧 Preparando envío de email', [
                'email' => $email,
                'code' => $code,
                'user_name' => $user->name,
                'mail_driver' => config('mail.default'),
            ]);

            // Guardar o actualizar código en la base de datos
            EmailVerification::updateOrCreate(
                ['email' => $email],
                [
                    'code' => $code,
                    'attempts' => 0,
                    'expires_at' => now()->addMinutes(10),
                ]
            );

            \Log::info('💾 Código guardado en BD');

            // Enviar email con Mailgun
            \Log::info('📮 Intentando enviar email...');
            Mail::to($email)->send(new VerificationCodeMail($code, $user->name));
            \Log::info('✅ Email enviado (según Laravel)');

            RateLimiter::hit($key, 3600);

            return response()->json([
                'success' => true,
                'message' => 'Código de verificación enviado exitosamente',
            ], 200);

        } catch (\Exception $e) {
            \Log::error('❌ Error al enviar código:', [
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Error al enviar el código',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Verificar código de email
     */
    public function verifyEmail(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:users,email',
            'code' => 'required|string|size:6',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Datos inválidos',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $email = $request->email;
            $code = $request->code;

            $verification = EmailVerification::where('email', $email)->first();

            if (!$verification) {
                return response()->json([
                    'success' => false,
                    'message' => 'No hay código de verificación pendiente',
                ], 404);
            }

            // Verificar si expiró
            if (now()->greaterThan($verification->expires_at)) {
                return response()->json([
                    'success' => false,
                    'message' => 'El código ha expirado. Solicita uno nuevo.',
                ], 400);
            }

            // Verificar intentos máximos
            if ($verification->attempts >= 5) {
                return response()->json([
                    'success' => false,
                    'message' => 'Máximo de intentos alcanzado. Solicita un nuevo código.',
                ], 400);
            }

            // Verificar el código
            if ($verification->code !== $code) {
                $verification->increment('attempts');

                return response()->json([
                    'success' => false,
                    'message' => 'Código incorrecto',
                    'attempts_left' => 5 - $verification->attempts,
                ], 400);
            }

            // Código correcto - marcar email como verificado
            $user = User::where('email', $email)->first();
            $user->email_verified_at = now();
            $user->save();

            // Eliminar registro de verificación
            $verification->delete();

            return response()->json([
                'success' => true,
                'message' => 'Email verificado exitosamente',
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al verificar el código',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Reenviar código de verificación
     */
    public function resendVerificationCode(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|exists:users,email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Email inválido',
                'errors' => $validator->errors()
            ], 422);
        }

        // Reutilizar la función de envío
        return $this->sendVerificationCode($request);
    }
}
