<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Dataset;
use App\Models\QueryDataset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SavedQueryController extends Controller
{
    /**
     * Obtener todas las búsquedas guardadas del usuario
     */
    public function index(Request $request)
    {
        $queries = QueryDataset::where('user_id', $request->user()->id)
            ->with('dataset:id,name')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $queries
        ]);
    }

    /**
     * Obtener búsquedas guardadas por dataset
     */
    public function getByDataset(Request $request, $datasetId)
    {
        // Verificar que el usuario tenga acceso al dataset
        $dataset = Dataset::where('id', $datasetId)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        $queries = QueryDataset::where('user_id', $request->user()->id)
            ->where('dataset_id', $datasetId)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $queries
        ]);
    }

    /**
     * Guardar una nueva búsqueda
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'dataset_id' => 'required|exists:datasets,id',
            'query' => 'required|array',
            'title' => 'nullable|string|max:255'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        // Verificar que el usuario tenga acceso al dataset
        $dataset = Dataset::where('id', $request->dataset_id)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        // Generar título automático si no se proporciona
        $title = $request->title;
        if (!$title) {
            $title = $this->generateQueryTitle($request->query);
        }

        // Preparar el query con el título
        $queryData = $request->query;
        $queryData['title'] = $title;

        $savedQuery = QueryDataset::create([
            'user_id' => $request->user()->id,
            'dataset_id' => $request->dataset_id,
            'query' => $queryData
        ]);

        return response()->json([
            'success' => true,
            'data' => $savedQuery,
            'message' => 'Búsqueda guardada exitosamente'
        ], 201);
    }

    /**
     * Eliminar una búsqueda guardada
     */
    public function destroy(Request $request, $id)
    {
        $query = QueryDataset::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $query->delete();

        return response()->json([
            'success' => true,
            'message' => 'Búsqueda eliminada exitosamente'
        ]);
    }

    /**
     * Generar un título descriptivo para la búsqueda
     */
    private function generateQueryTitle($query)
    {
        $parts = [];

        // Convertir a array si es necesario
        if (!is_array($query)) {
            return 'Búsqueda sin filtros';
        }

        // Eliminar campos vacíos
        $activeFilters = array_filter($query, function($value) {
            return $value !== '' && $value !== null;
        });

        if (empty($activeFilters)) {
            return 'Búsqueda sin filtros';
        }

        // Construir título basado en filtros activos
        foreach ($activeFilters as $key => $value) {
            if (in_array($key, ['title', 'info'])) continue;

            $parts[] = ucfirst(str_replace('_', ' ', $key)) . ': ' . $value;
        }

        if (empty($parts)) {
            return 'Búsqueda sin filtros';
        }

        return implode(', ', array_slice($parts, 0, 3));
    }
}
