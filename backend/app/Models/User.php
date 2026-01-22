<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'is_validated',
        'email_verified_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    /**
     * Relación muchos a muchos con Branches a través de user_branches
     */
    public function branches(): BelongsToMany
    {
        return $this->belongsToMany(Branch::class, 'user_branches')
            ->withTimestamps()
            ->withPivot('assigned_at');
    }

    /**
     * Relación con user_branches
     */
    public function userBranches(): HasMany
    {
        return $this->hasMany(UserBranch::class);
    }

    /**
     * Relación con sesiones
     */
    public function sessions(): HasMany
    {
        return $this->hasMany(UserSession::class);
    }

    /**
     * Obtener sesiones activas
     */
    public function activeSessions(): HasMany
    {
        return $this->sessions()->where('expires_at', '>', now());
    }

    /**
     * Obtener la primera compañía del usuario (a través de su primera sucursal)
     */
    public function getCompanyAttribute(): ?Company
    {
        $firstBranch = $this->branches()->first();
        return $firstBranch?->company;
    }

    /**
     * Obtener todas las compañías del usuario
     */
    public function getCompaniesAttribute()
    {
        return $this->branches()
            ->with('company')
            ->get()
            ->pluck('company')
            ->unique('id');
    }

    /**
     * Obtener política de seguridad de la compañía
     */
    public function getSecurityPolicy(): ?SecurityPolicy
    {
        $company = $this->company;
        return $company?->securityPolicy;
    }

    /**
     * Verificar si el usuario tiene una política de seguridad
     */
    public function hasSecurityPolicy(): bool
    {
        return $this->company && $this->company->securityPolicy !== null;
    }

    /**
     * Verificar si el usuario pertenece a una compañía específica
     */
    public function belongsToCompany(int $companyId): bool
    {
        return $this->branches()
            ->whereHas('company', function ($query) use ($companyId) {
                $query->where('id', $companyId);
            })
            ->exists();
    }

    /**
     * Verificar si el usuario pertenece a una sucursal específica
     */
    public function belongsToBranch(int $branchId): bool
    {
        return $this->branches()->where('branches.id', $branchId)->exists();
    }

    /**
     * Asignar usuario a una sucursal
     */
    public function assignToBranch(int $branchId): void
    {
        if (!$this->belongsToBranch($branchId)) {
            $this->branches()->attach($branchId, [
                'assigned_at' => now(),
            ]);
        }
    }

    /**
     * Remover usuario de una sucursal
     */
    public function removeFromBranch(int $branchId): void
    {
        $this->branches()->detach($branchId);
    }

    /**
     * Verificar si requiere MFA
     */
    public function requiresMfa(): bool
    {
        $policy = $this->getSecurityPolicy();
        return $policy ? $policy->isMfaEnabled() : false;
    }

    /**
     * Verificar si puede recordar dispositivos
     */
    public function canRememberDevices(): bool
    {
        $policy = $this->getSecurityPolicy();
        return $policy ? $policy->canRememberDevices() : true;
    }

    /**
     * Verificar si bloquea nuevos dispositivos
     */
    public function shouldBlockNewDevices(): bool
    {
        $policy = $this->getSecurityPolicy();
        return $policy ? $policy->shouldBlockNewDevices() : false;
    }

    /**
     * Validar contraseña contra política de seguridad
     */
    public function validatePasswordAgainstPolicy(string $password): array
    {
        $policy = $this->getSecurityPolicy();

        if (!$policy) {
            // Sin política, validación básica
            return [
                'valid' => strlen($password) >= 8,
                'errors' => strlen($password) >= 8 ? [] : ['La contraseña debe tener al menos 8 caracteres'],
            ];
        }

        return $policy->validatePassword($password);
    }

    /**
     * Cerrar todas las sesiones del usuario
     */
    public function revokeAllSessions(?string $exceptToken = null): int
    {
        $query = $this->sessions();

        if ($exceptToken) {
            $query->where('session_token', '!=', $exceptToken);
        }

        return $query->delete();
    }

    /**
     * Verificar si el usuario es admin
     */
    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    /**
     * Verificar si el usuario es de un rol específico
     */
    public function hasRole(string|array $roles): bool
    {
        if (is_array($roles)) {
            return in_array($this->role, $roles);
        }

        return $this->role === $roles;
    }

    /**
     * Obtener nombre de todas las sucursales del usuario
     */
    public function getBranchNamesAttribute(): array
    {
        return $this->branches()->pluck('branch_name')->toArray();
    }

    /**
     * Obtener nombre de la compañía principal
     */
    public function getCompanyNameAttribute(): ?string
    {
        return $this->company?->company_name;
    }
}
