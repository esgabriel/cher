<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DatasetDetail extends Model
{
    use HasFactory;

    protected $fillable = [
        'dataset_id',
        'unique_identifier',
        'detail_info'
    ];

    protected $casts = [
        'detail_info' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime'
    ];

    /**
     * Relación con el dataset padre
     */
    public function dataset()
    {
        return $this->belongsTo(Dataset::class);
    }
}
