<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EmailVerification extends Model
{
    protected $fillable = [
        'email',
        'code',
        'attempts',
        'expires_at',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
    ];

    /**
     * Verificar si el código ha expirado
     */
    public function isExpired(): bool
    {
        return now()->isAfter($this->expires_at);
    }

    /**
     * Verificar si se alcanzó el máximo de intentos
     */
    public function hasMaxAttempts(): bool
    {
        return $this->attempts >= 5;
    }

    /**
     * Incrementar intentos
     */
    public function incrementAttempts(): void
    {
        $this->increment('attempts');
    }
}
