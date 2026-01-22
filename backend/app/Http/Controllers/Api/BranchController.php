<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Models\Company;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BranchController extends Controller
{
    /**
     * Listar todas las sucursales
     */
    public function index(Request $request)
    {
        try {
            $query = Branch::query();

            // Filtrar por compañía
            if ($request->has('company_id')) {
                $query->where('company_id', $request->company_id);
            }

            // Búsqueda
            if ($request->has('search')) {
                $search = $request->search;
                $query->where('branch_name', 'ILIKE', "%{$search}%");
            }

            // Ordenamiento
            $sortBy = $request->get('sort_by', 'created_at');
            $sortOrder = $request->get('sort_order', 'desc');
            $query->orderBy($sortBy, $sortOrder);

            // Paginación
            $perPage = $request->get('per_page', 15);
            $branches = $query->with(['company'])
                ->withCount('users')
                ->paginate($perPage);

            return response()->json([
                'success' => true,
                'data' => [
                    'branches' => $branches->items(),
                    'pagination' => [
                        'total' => $branches->total(),
                        'per_page' => $branches->perPage(),
                        'current_page' => $branches->currentPage(),
                        'last_page' => $branches->lastPage(),
                    ],
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al obtener sucursales',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtener una sucursal específica
     */
    public function show($id)
    {
        try {
            $branch = Branch::with(['company', 'users'])
                ->withCount('users')
                ->findOrFail($id);

            return response()->json([
                'success' => true,
                'data' => [
                    'branch' => $branch,
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Sucursal no encontrada',
                'error' => $e->getMessage()
            ], 404);
        }
    }

    /**
     * Crear nueva sucursal
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'branch_name' => 'required|string|max:255',
            'company_id' => 'required|exists:companies,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $branch = Branch::create([
                'branch_name' => $request->branch_name,
                'company_id' => $request->company_id,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Sucursal creada exitosamente',
                'data' => [
                    'branch' => $branch->load('company'),
                ],
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al crear sucursal',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Actualizar sucursal
     */
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'branch_name' => 'sometimes|string|max:255',
            'company_id' => 'sometimes|exists:companies,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $branch = Branch::findOrFail($id);
            $branch->update($request->only(['branch_name', 'company_id']));

            return response()->json([
                'success' => true,
                'message' => 'Sucursal actualizada exitosamente',
                'data' => [
                    'branch' => $branch->fresh(['company']),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al actualizar sucursal',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Eliminar sucursal
     */
    public function destroy($id)
    {
        try {
            $branch = Branch::findOrFail($id);

            // Verificar si tiene usuarios asignados
            if ($branch->users()->count() > 0) {
                return response()->json([
                    'success' => false,
                    'message' => 'No se puede eliminar la sucursal porque tiene usuarios asignados',
                ], 400);
            }

            $branch->delete();

            return response()->json([
                'success' => true,
                'message' => 'Sucursal eliminada exitosamente',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al eliminar sucursal',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Asignar usuario a sucursal
     */
    public function assignUser(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $branch = Branch::findOrFail($id);
            $user = User::findOrFail($request->user_id);

            // Verificar si ya está asignado
            if ($branch->hasUser($user)) {
                return response()->json([
                    'success' => false,
                    'message' => 'El usuario ya está asignado a esta sucursal',
                ], 400);
            }

            $branch->assignUser($user);

            return response()->json([
                'success' => true,
                'message' => 'Usuario asignado exitosamente',
                'data' => [
                    'branch' => $branch->fresh(['users']),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al asignar usuario',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remover usuario de sucursal
     */
    public function removeUser(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'user_id' => 'required|exists:users,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $branch = Branch::findOrFail($id);
            $user = User::findOrFail($request->user_id);

            // Verificar si está asignado
            if (!$branch->hasUser($user)) {
                return response()->json([
                    'success' => false,
                    'message' => 'El usuario no está asignado a esta sucursal',
                ], 400);
            }

            $branch->removeUser($user);

            return response()->json([
                'success' => true,
                'message' => 'Usuario removido exitosamente',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al remover usuario',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtener usuarios de una sucursal
     */
    public function getUsers($id)
    {
        try {
            $branch = Branch::findOrFail($id);
            $users = $branch->users()
                ->with(['sessions' => function($q) {
                    $q->where('expires_at', '>', now());
                }])
                ->get();

            return response()->json([
                'success' => true,
                'data' => [
                    'users' => $users,
                    'total' => $users->count(),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al obtener usuarios',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Asignar múltiples usuarios a una sucursal
     */
    public function assignMultipleUsers(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'user_ids' => 'required|array',
            'user_ids.*' => 'exists:users,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $branch = Branch::findOrFail($id);
            $assigned = 0;
            $skipped = 0;

            foreach ($request->user_ids as $userId) {
                $user = User::find($userId);

                if (!$branch->hasUser($user)) {
                    $branch->assignUser($user);
                    $assigned++;
                } else {
                    $skipped++;
                }
            }

            return response()->json([
                'success' => true,
                'message' => "Se asignaron {$assigned} usuarios, {$skipped} ya estaban asignados",
                'data' => [
                    'assigned' => $assigned,
                    'skipped' => $skipped,
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al asignar usuarios',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
