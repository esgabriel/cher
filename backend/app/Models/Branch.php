<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Branch extends Model
{
    protected $table = 'branches';

    protected $fillable = [
        'branch_name',
        'company_id',
    ];

    /**
     * Relación con Company
     */
    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    /**
     * Relación muchos a muchos con Users a través de user_branches
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'user_branches')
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
     * Verificar si un usuario pertenece a esta sucursal
     */
    public function hasUser(User $user): bool
    {
        return $this->users()->where('users.id', $user->id)->exists();
    }

    /**
     * Asignar usuario a la sucursal
     */
    public function assignUser(User $user): void
    {
        if (!$this->hasUser($user)) {
            $this->users()->attach($user->id, [
                'assigned_at' => now(),
            ]);
        }
    }

    /**
     * Remover usuario de la sucursal
     */
    public function removeUser(User $user): void
    {
        $this->users()->detach($user->id);
    }

    /**
     * Obtener política de seguridad de la compañía
     */
    public function getSecurityPolicy(): ?SecurityPolicy
    {
        return $this->company->securityPolicy;
    }

    /**
     * Obtener total de usuarios en la sucursal
     */
    public function getTotalUsersAttribute(): int
    {
        return $this->users()->count();
    }
}
