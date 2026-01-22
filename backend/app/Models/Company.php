<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;

class Company extends Model
{
    protected $fillable = [
        'company_name',
        'email_company_manager',
        'logo',
        'location',
    ];

    /**
     * Relación con sucursales
     */
    public function branches(): HasMany
    {
        return $this->hasMany(Branch::class);
    }

    /**
     * Relación con política de seguridad
     */
    public function securityPolicy(): HasOne
    {
        return $this->hasOne(SecurityPolicy::class);
    }

    public function users()
    {
        return $this->hasManyThrough(
            User::class,
            Branch::class,
            'company_id',
            'id',
            'id',
            'id'
        )->join('user_branches', function ($join) {
            $join->on('users.id', '=', 'user_branches.user_id')
                ->on('branches.id', '=', 'user_branches.branch_id');
        })->distinct();
    }

    /**
     * Obtener o crear política de seguridad
     */
    public function getOrCreateSecurityPolicy(): SecurityPolicy
    {
        if (!$this->securityPolicy) {
            return SecurityPolicy::createDefaultForCompany($this->id);
        }

        return $this->securityPolicy;
    }

    /**
     * Verificar si un usuario pertenece a esta compañía
     */
    public function hasUser(User $user): bool
    {
        return $this->users()->where('users.id', $user->id)->exists();
    }

    /**
     * Obtener total de usuarios en la compañía
     */
    public function getTotalUsersAttribute(): int
    {
        return $this->users()->count();
    }

    /**
     * Obtener total de sucursales
     */
    public function getTotalBranchesAttribute(): int
    {
        return $this->branches()->count();
    }

    /**
     * Boot method para crear política por defecto
     */
    protected static function boot()
    {
        parent::boot();

        // Crear política de seguridad por defecto al crear una compañía
        static::created(function ($company) {
            SecurityPolicy::createDefaultForCompany($company->id);
        });
    }
}
