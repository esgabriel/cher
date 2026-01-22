<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SecurityPolicy extends Model
{
    protected $table = 'security_policies';

    protected $fillable = [
        'company_id',
        'mfa',
        'remember_device',
        'trusted_device_duration_in_days',
        'block_new_device',
        'password_policy',
    ];

    protected $casts = [
        'mfa' => 'boolean',
        'remember_device' => 'boolean',
        'trusted_device_duration_in_days' => 'integer',
        'block_new_device' => 'boolean',
        'password_policy' => 'array', // JSONB se castea a array
    ];

    protected $attributes = [
        'mfa' => false,
        'remember_device' => true,
        'trusted_device_duration_in_days' => 30,
        'block_new_device' => false,
    ];

    /**
     * Relación con Company
     */
    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    /**
     * Verificar si MFA está habilitado
     */
    public function isMfaEnabled(): bool
    {
        return $this->mfa;
    }

    /**
     * Verificar si se pueden recordar dispositivos
     */
    public function canRememberDevices(): bool
    {
        return $this->remember_device;
    }

    /**
     * Verificar si se bloquean nuevos dispositivos
     */
    public function shouldBlockNewDevices(): bool
    {
        return $this->block_new_device;
    }

    /**
     * Obtener duración de confianza de dispositivos en días
     */
    public function getTrustedDeviceDuration(): int
    {
        return $this->trusted_device_duration_in_days ?? 30;
    }

    /**
     * Obtener política de contraseña
     */
    public function getPasswordPolicy(): array
    {
        return $this->password_policy ?? [
            'min_length' => 8,
            'require_uppercase' => true,
            'require_lowercase' => true,
            'require_numbers' => true,
            'require_special_chars' => true,
            'expiration_days' => null,
        ];
    }

    /**
     * Validar contraseña contra la política
     */
    public function validatePassword(string $password): array
    {
        $policy = $this->getPasswordPolicy();
        $errors = [];

        // Longitud mínima
        if (isset($policy['min_length']) && strlen($password) < $policy['min_length']) {
            $errors[] = "La contraseña debe tener al menos {$policy['min_length']} caracteres";
        }

        // Mayúsculas
        if (($policy['require_uppercase'] ?? false) && !preg_match('/[A-Z]/', $password)) {
            $errors[] = "La contraseña debe contener al menos una letra mayúscula";
        }

        // Minúsculas
        if (($policy['require_lowercase'] ?? false) && !preg_match('/[a-z]/', $password)) {
            $errors[] = "La contraseña debe contener al menos una letra minúscula";
        }

        // Números
        if (($policy['require_numbers'] ?? false) && !preg_match('/[0-9]/', $password)) {
            $errors[] = "La contraseña debe contener al menos un número";
        }

        // Caracteres especiales
        if (($policy['require_special_chars'] ?? false) && !preg_match('/[^A-Za-z0-9]/', $password)) {
            $errors[] = "La contraseña debe contener al menos un caracter especial";
        }

        return [
            'valid' => empty($errors),
            'errors' => $errors,
        ];
    }

    /**
     * Actualizar política de contraseña
     */
    public function updatePasswordPolicy(array $policy): bool
    {
        $currentPolicy = $this->getPasswordPolicy();
        $newPolicy = array_merge($currentPolicy, $policy);

        return $this->update([
            'password_policy' => $newPolicy,
        ]);
    }

    /**
     * Scope para obtener políticas de una compañía
     */
    public function scopeForCompany($query, int $companyId)
    {
        return $query->where('company_id', $companyId);
    }

    /**
     * Crear política de seguridad por defecto para una compañía
     */
    public static function createDefaultForCompany(int $companyId): self
    {
        return self::create([
            'company_id' => $companyId,
            'mfa' => false,
            'remember_device' => true,
            'trusted_device_duration_in_days' => 30,
            'block_new_device' => false,
            'password_policy' => [
                'min_length' => 8,
                'require_uppercase' => true,
                'require_lowercase' => true,
                'require_numbers' => true,
                'require_special_chars' => false,
                'expiration_days' => null,
            ],
        ]);
    }
}
