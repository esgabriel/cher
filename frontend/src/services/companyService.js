import { api } from './authServices';

const companyService = {
    // ==================== COMPANIES ====================

    /**
     * Obtener todas las compañías
     */
    getCompanies: async (params = {}) => {
        try {
            const response = await api.get('/companies', { params });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener compañías',
            };
        }
    },

    /**
     * Obtener una compañía específica
     */
    getCompany: async (id) => {
        try {
            const response = await api.get(`/companies/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener compañía',
            };
        }
    },

    /**
     * Crear nueva compañía
     */
    createCompany: async (companyData) => {
        try {
            const formData = new FormData();
            formData.append('company_name', companyData.company_name);
            formData.append('email_company_manager', companyData.email_company_manager);

            if (companyData.location) {
                formData.append('location', companyData.location);
            }

            if (companyData.logo) {
                formData.append('logo', companyData.logo);
            }

            const response = await api.post('/companies', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al crear compañía',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Actualizar compañía
     */
    updateCompany: async (id, companyData) => {
        try {
            const formData = new FormData();

            if (companyData.company_name) {
                formData.append('company_name', companyData.company_name);
            }

            if (companyData.email_company_manager) {
                formData.append('email_company_manager', companyData.email_company_manager);
            }

            if (companyData.location) {
                formData.append('location', companyData.location);
            }

            if (companyData.logo) {
                formData.append('logo', companyData.logo);
            }

            // Laravel no soporta PUT con FormData, usar POST con _method
            formData.append('_method', 'PUT');

            const response = await api.post(`/companies/${id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al actualizar compañía',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Eliminar compañía
     */
    deleteCompany: async (id) => {
        try {
            const response = await api.delete(`/companies/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al eliminar compañía',
            };
        }
    },

    /**
     * Obtener usuarios de una compañía
     */
    getCompanyUsers: async (id) => {
        try {
            const response = await api.get(`/companies/${id}/users`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener usuarios',
            };
        }
    },

    /**
     * Obtener estadísticas de la compañía
     */
    getCompanyStats: async (id) => {
        try {
            const response = await api.get(`/companies/${id}/stats`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener estadísticas',
            };
        }
    },

    // ==================== BRANCHES ====================

    /**
     * Obtener todas las sucursales
     */
    getBranches: async (params = {}) => {
        try {
            const response = await api.get('/branches', { params });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener sucursales',
            };
        }
    },

    /**
     * Obtener una sucursal específica
     */
    getBranch: async (id) => {
        try {
            const response = await api.get(`/branches/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener sucursal',
            };
        }
    },

    /**
     * Crear nueva sucursal
     */
    createBranch: async (branchData) => {
        try {
            const response = await api.post('/branches', branchData);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al crear sucursal',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Actualizar sucursal
     */
    updateBranch: async (id, branchData) => {
        try {
            const response = await api.put(`/branches/${id}`, branchData);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al actualizar sucursal',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Eliminar sucursal
     */
    deleteBranch: async (id) => {
        try {
            const response = await api.delete(`/branches/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al eliminar sucursal',
            };
        }
    },

    /**
     * Asignar usuario a sucursal
     */
    assignUserToBranch: async (branchId, userId) => {
        try {
            const response = await api.post(`/branches/${branchId}/users`, {
                user_id: userId,
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al asignar usuario',
            };
        }
    },

    /**
     * Remover usuario de sucursal
     */
    removeUserFromBranch: async (branchId, userId) => {
        try {
            const response = await api.delete(`/branches/${branchId}/users`, {
                data: { user_id: userId },
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al remover usuario',
            };
        }
    },

    /**
     * Obtener usuarios de una sucursal
     */
    getBranchUsers: async (id) => {
        try {
            const response = await api.get(`/branches/${id}/users`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener usuarios',
            };
        }
    },

    /**
     * Asignar múltiples usuarios a una sucursal
     */
    assignMultipleUsers: async (branchId, userIds) => {
        try {
            const response = await api.post(`/branches/${branchId}/users/multiple`, {
                user_ids: userIds,
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al asignar usuarios',
            };
        }
    },
};

export default companyService;