<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Dataset extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'filename',
        'records',
        'fields_to_preview',
        'created_by'
    ];

    protected $casts = [
        'fields_to_preview' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime'
    ];

    /**
     * Relación con el usuario creador
     */
    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * Relación con los detalles del dataset
     */
    public function details()
    {
        return $this->hasMany(DatasetDetail::class);
    }
}

