<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Dataset;
use App\Models\DatasetDetail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class DatasetDetailController extends Controller
{
    /**
     * Insertar múltiples registros en bulk
     */
    public function bulkInsert(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'records' => 'required|array',
            'records.*.dataset_id' => 'required|exists:datasets,id',
            'records.*.unique_identifier' => 'required|string|max:255',
            'records.*.detail_info' => 'required|array'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        // Verificar que el usuario tiene acceso al dataset
        $datasetId = $request->records[0]['dataset_id'];
        $dataset = Dataset::where('id', $datasetId)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        try {
            DB::beginTransaction();

            $inserted = 0;
            foreach ($request->records as $record) {
                DatasetDetail::create([
                    'dataset_id' => $record['dataset_id'],
                    'unique_identifier' => $record['unique_identifier'],
                    'detail_info' => $record['detail_info']
                ]);
                $inserted++;
            }

            // Actualizar el contador de registros
            $dataset->update(['records' => $dataset->records + $inserted]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => "Se insertaron {$inserted} registros exitosamente",
                'inserted' => $inserted
            ]);

        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Error al insertar registros: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Upsert: Actualizar si existe, insertar si no existe
     */
    public function upsert(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'dataset_id' => 'required|exists:datasets,id',
            'records' => 'required|array',
            'records.*.unique_identifier' => 'required|string|max:255',
            'records.*.detail_info' => 'required|array'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        // Verificar que el usuario tiene acceso al dataset
        $dataset = Dataset::where('id', $request->dataset_id)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        try {
            DB::beginTransaction();

            $inserted = 0;
            $updated = 0;
            $newFields = [];

            foreach ($request->records as $record) {
                $existing = DatasetDetail::where('dataset_id', $request->dataset_id)
                    ->where('unique_identifier', $record['unique_identifier'])
                    ->first();

                if ($existing) {
                    // Actualizar registro existente
                    $existing->update([
                        'detail_info' => $record['detail_info']
                    ]);
                    $updated++;
                } else {
                    // Insertar nuevo registro
                    DatasetDetail::create([
                        'dataset_id' => $request->dataset_id,
                        'unique_identifier' => $record['unique_identifier'],
                        'detail_info' => $record['detail_info']
                    ]);
                    $inserted++;
                }

                // Detectar nuevos campos
                $currentFields = array_keys($record['detail_info']);
                foreach ($currentFields as $field) {
                    if (!in_array($field, $dataset->fields_to_preview ?? [])) {
                        $newFields[] = $field;
                    }
                }
            }

            // Actualizar fields_to_preview si hay campos nuevos
            if (!empty($newFields)) {
                $newFields = array_unique($newFields);
                $updatedFields = array_unique(array_merge($dataset->fields_to_preview ?? [], $newFields));
                $dataset->update(['fields_to_preview' => $updatedFields]);
            }

            // Actualizar el contador de registros
            $totalRecords = DatasetDetail::where('dataset_id', $request->dataset_id)->count();
            $dataset->update(['records' => $totalRecords]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => "Proceso completado: {$inserted} insertados, {$updated} actualizados",
                'inserted' => $inserted,
                'updated' => $updated,
                'new_fields' => $newFields
            ]);

        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'success' => false,
                'message' => 'Error al procesar registros: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtener registros de un dataset
     */
    public function index(Request $request, $datasetId)
    {
        $dataset = Dataset::where('id', $datasetId)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        $details = DatasetDetail::where('dataset_id', $datasetId)
            ->orderBy('created_at', 'desc')
            ->paginate($request->per_page ?? 50);

        return response()->json([
            'success' => true,
            'data' => $details
        ]);
    }

    /**
     * Buscar registros con filtros dinámicos
     */
    public function search(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'dataset_id' => 'required|exists:datasets,id',
            'filters' => 'sometimes|array',
            'page' => 'sometimes|integer|min:1',
            'per_page' => 'sometimes|integer|min:1|max:100'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        // Verificar que el usuario tiene acceso al dataset
        $dataset = Dataset::where('id', $request->dataset_id)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        $query = DatasetDetail::where('dataset_id', $request->dataset_id);

        // Aplicar filtros dinámicos sobre detail_info (JSONB)
        if ($request->has('filters') && is_array($request->filters)) {
            foreach ($request->filters as $key => $value) {
                if ($value === '' || $value === null) continue;

                // Filtros de rango (Min/Max)
                if (str_ends_with($key, 'Min')) {
                    $field = str_replace('Min', '', $key);
                    $query->whereRaw("CAST(detail_info->>? AS NUMERIC) >= ?", [$field, $value]);
                }
                elseif (str_ends_with($key, 'Max')) {
                    $field = str_replace('Max', '', $key);
                    $query->whereRaw("CAST(detail_info->>? AS NUMERIC) <= ?", [$field, $value]);
                }
                // Filtro exacto o parcial con ILIKE
                else {
                    $query->where("detail_info->{$key}", 'ILIKE', "%{$value}%");
                }
            }
        }

        $perPage = $request->per_page ?? 50;
        $details = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $details
        ]);
    }

    /**
     * Eliminar un registro específico
     */
    public function destroy(Request $request, $id)
    {
        $detail = DatasetDetail::findOrFail($id);

        // Verificar que el usuario tiene acceso al dataset
        $dataset = Dataset::where('id', $detail->dataset_id)
            ->where('created_by', $request->user()->id)
            ->firstOrFail();

        $detail->delete();

        // Actualizar contador
        $dataset->decrement('records');

        return response()->json([
            'success' => true,
            'message' => 'Registro eliminado exitosamente'
        ]);
    }
}
