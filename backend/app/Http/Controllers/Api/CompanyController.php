<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

class CompanyController extends Controller
{
    /**
     * Listar todas las compañías
     */
    public function index(Request $request)
    {
        try {
            $query = Company::query();

            // Búsqueda
            if ($request->has('search')) {
                $search = $request->search;
                $query->where(function($q) use ($search) {
                    $q->where('company_name', 'ILIKE', "%{$search}%")
                        ->orWhere('email_company_manager', 'ILIKE', "%{$search}%");
                });
            }

            // Ordenamiento
            $sortBy = $request->get('sort_by', 'created_at');
            $sortOrder = $request->get('sort_order', 'desc');
            $query->orderBy($sortBy, $sortOrder);

            // Paginación
            $perPage = $request->get('per_page', 15);
            $companies = $query->with(['branches', 'securityPolicy'])
                ->withCount(['branches', 'users'])
                ->paginate($perPage);

            return response()->json([
                'success' => true,
                'data' => [
                    'companies' => $companies->items(),
                    'pagination' => [
                        'total' => $companies->total(),
                        'per_page' => $companies->perPage(),
                        'current_page' => $companies->currentPage(),
                        'last_page' => $companies->lastPage(),
                    ],
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al obtener compañías',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtener una compañía específica
     */
    public function show($id)
    {
        try {
            $company = Company::with(['branches.users', 'securityPolicy'])
                ->withCount(['branches', 'users'])
                ->findOrFail($id);

            return response()->json([
                'success' => true,
                'data' => [
                    'company' => $company,
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Compañía no encontrada',
                'error' => $e->getMessage()
            ], 404);
        }
    }

    /**
     * Crear nueva compañía
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'company_name' => 'required|string|max:255',
            'email_company_manager' => 'required|email|max:255|unique:companies,email_company_manager',
            'logo' => 'nullable|image|mimes:jpeg,png,jpg,svg|max:2048',
            'location' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $data = $request->only(['company_name', 'email_company_manager', 'location']);

            // Subir logo si existe
            if ($request->hasFile('logo')) {
                $logoPath = $request->file('logo')->store('companies/logos', 'public');
                $data['logo'] = $logoPath;
            }

            $company = Company::create($data);

            // La política de seguridad se crea automáticamente en el boot del modelo

            return response()->json([
                'success' => true,
                'message' => 'Compañía creada exitosamente',
                'data' => [
                    'company' => $company->load(['securityPolicy']),
                ],
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al crear compañía',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Actualizar compañía
     */
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'company_name' => 'sometimes|string|max:255',
            'email_company_manager' => 'sometimes|email|max:255|unique:companies,email_company_manager,' . $id,
            'logo' => 'nullable|image|mimes:jpeg,png,jpg,svg|max:2048',
            'location' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Errores de validación',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $company = Company::findOrFail($id);

            $data = $request->only(['company_name', 'email_company_manager', 'location']);

            // Subir nuevo logo si existe
            if ($request->hasFile('logo')) {
                // Eliminar logo anterior
                if ($company->logo) {
                    Storage::disk('public')->delete($company->logo);
                }

                $logoPath = $request->file('logo')->store('companies/logos', 'public');
                $data['logo'] = $logoPath;
            }

            $company->update($data);

            return response()->json([
                'success' => true,
                'message' => 'Compañía actualizada exitosamente',
                'data' => [
                    'company' => $company->fresh(['branches', 'securityPolicy']),
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al actualizar compañía',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Eliminar compañía (soft delete)
     */
    public function destroy($id)
    {
        try {
            $company = Company::findOrFail($id);

            // Verificar si tiene usuarios asignados
            if ($company->users()->count() > 0) {
                return response()->json([
                    'success' => false,
                    'message' => 'No se puede eliminar la compañía porque tiene usuarios asignados',
                ], 400);
            }

            $company->delete();

            return response()->json([
                'success' => true,
                'message' => 'Compañía eliminada exitosamente',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al eliminar compañía',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Obtener usuarios de una compañía
     */
    public function getUsers($id)
    {
        try {
            $company = Company::findOrFail($id);
            $users = $company->users()
                ->with(['branches' => function($q) use ($id) {
                    $q->where('company_id', $id);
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
     * Obtener estadísticas de la compañía
     */
    public function getStats($id)
    {
        try {
            $company = Company::withCount(['branches', 'users'])->findOrFail($id);

            $activeSessions = \DB::table('user_sessions')
                ->join('user_branches', 'user_sessions.user_id', '=', 'user_branches.user_id')
                ->join('branches', 'user_branches.branch_id', '=', 'branches.id')
                ->where('branches.company_id', $id)
                ->where('user_sessions.expires_at', '>', now())
                ->distinct('user_sessions.id')
                ->count();

            return response()->json([
                'success' => true,
                'data' => [
                    'stats' => [
                        'total_branches' => $company->branches_count,
                        'total_users' => $company->users_count,
                        'active_sessions' => $activeSessions,
                    ],
                ],
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error al obtener estadísticas',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
