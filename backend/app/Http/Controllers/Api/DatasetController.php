<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Dataset;
use App\Models\DatasetDetail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class DatasetController extends Controller
{
    /**
     * Listar todos los datasets del usuario
     */
    public function index(Request $request)
    {
        $datasets = Dataset::where('created_by', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $datasets
        ]);
    }

    /**
     * Crear un nuevo dataset
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'filename' => 'required|string|max:255',
            'records' => 'required|integer|min:0',
            'fields_to_preview' => 'nullable|array'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $dataset = Dataset::create([
            'name' => $request->name,
            'filename' => $request->filename,
            'records' => $request->records,
            'fields_to_preview' => $request->fields_to_preview,
            'created_by' => $request->user()->id
        ]);

        return response()->json([
            'success' => true,
            'data' => $dataset
        ], 201);
    }

    /**
     * Obtener un dataset específico
     */
    public function show(Request $request, $id)
    {
        $dataset = Dataset::where('id', $id)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $dataset
        ]);
    }

    /**
     * Actualizar un dataset
     */
    public function update(Request $request, $id)
    {
        $dataset = Dataset::where('id', $id)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|string|max:255',
            'records' => 'sometimes|integer|min:0',
            'fields_to_preview' => 'sometimes|array'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $dataset->update($request->only(['name', 'records', 'fields_to_preview']));

        return response()->json([
            'success' => true,
            'data' => $dataset
        ]);
    }

    /**
     * Eliminar un dataset
     */
    public function destroy(Request $request, $id)
    {
        $dataset = Dataset::where('id', $id)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        $dataset->delete();

        return response()->json([
            'success' => true,
            'message' => 'Dataset eliminado exitosamente'
        ]);
    }
}
