<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Carbon\Carbon;

class UserSession extends Model
{
    protected $fillable = [
        'user_id',
        'session_token',
        'device_identifier',
        'device_name',
        'ip_address',
        'user_agent',
        'is_trusted',
        'trusted_at',
        'last_activity',
        'expires_at',
        'requires_verification',
        'verification_code',
        'verification_code_expires_at',
        'verification_attempts',
        'verified_at',
    ];

    protected $casts = [
        'is_trusted' => 'boolean',
        'trusted_at' => 'datetime',
        'last_activity' => 'datetime',
        'expires_at' => 'datetime',
        'requires_verification' => 'boolean',
        'verification_code_expires_at' => 'datetime',
        'verified_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Verificar si la sesión ha expirado
     */
    public function isExpired(): bool
    {
        return Carbon::now()->isAfter($this->expires_at);
    }

    /**
     * Verificar si la sesión es válida
     */
    public function isValid(): bool
    {
        return !$this->isExpired() &&
            (!$this->requires_verification || $this->verified_at !== null);
    }

    /**
     * Actualizar última actividad
     */
    public function updateActivity(): void
    {
        $this->update([
            'last_activity' => Carbon::now(),
        ]);
    }

    /**
     * Marcar dispositivo como confiable
     */
    public function trustDevice(int $days): void
    {
        $this->update([
            'is_trusted' => true,
            'trusted_at' => Carbon::now(),
            'expires_at' => Carbon::now()->addDays($days),
        ]);
    }

    /**
     * Generar código de verificación
     */
    public function generateVerificationCode(): string
    {
        $code = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);

        $this->update([
            'verification_code' => bcrypt($code),
            'verification_code_expires_at' => Carbon::now()->addMinutes(10),
            'verification_attempts' => 0,
        ]);

        return $code;
    }

    /**
     * Verificar código
     */
    public function verifyCode(string $code): bool
    {
        // Verificar si el código ha expirado
        if (Carbon::now()->isAfter($this->verification_code_expires_at)) {
            return false;
        }

        // Incrementar intentos
        $this->increment('verification_attempts');

        // Verificar código
        if (password_verify($code, $this->verification_code)) {
            $this->update([
                'verified_at' => Carbon::now(),
                'requires_verification' => false,
                'verification_code' => null,
                'verification_code_expires_at' => null,
            ]);
            return true;
        }

        return false;
    }

    /**
     * Scope para sesiones activas
     */
    public function scopeActive($query)
    {
        return $query->where('expires_at', '>', Carbon::now());
    }

    /**
     * Scope para sesiones de un dispositivo específico
     */
    public function scopeForDevice($query, string $deviceIdentifier)
    {
        return $query->where('device_identifier', $deviceIdentifier);
    }
}
