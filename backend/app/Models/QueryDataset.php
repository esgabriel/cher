<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QueryDataset extends Model
{
    use HasFactory;

    protected $table = 'queries_datasets';

    protected $fillable = [
        'user_id',
        'dataset_id',
        'query'
    ];

    protected $casts = [
        'query' => 'array',
        'created_at' => 'datetime',
    ];

    public $timestamps = false;

    protected $dates = [
        'created_at'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function dataset()
    {
        return $this->belongsTo(Dataset::class);
    }

    public function getTitleAttribute()
    {
        return $this->query['title'] ?? 'Sin título';
    }

    public function getFiltersAttribute()
    {
        $filters = $this->query;
        unset($filters['title']);
        unset($filters['info']);
        return $filters;
    }

    public function scopeByUser($query, $userId)
    {
        return $query->where('user_id', $userId);
    }

    public function scopeByDataset($query, $datasetId)
    {
        return $query->where('dataset_id', $datasetId);
    }

    public function scopeRecent($query, $limit = 10)
    {
        return $query->orderBy('created_at', 'desc')->limit($limit);
    }

    protected static function boot()
    {
        parent::boot();

        // Evento: antes de crear
        static::creating(function ($model) {
            // Asegurar que created_at tenga valor
            if (!$model->created_at) {
                $model->created_at = now();
            }
        });
    }
}
