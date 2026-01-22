import { api } from './authServices';

const userService = {
    /**
     * Obtener todos los usuarios
     */
    getUsers: async (params = {}) => {
        try {
            const response = await api.get('/users', { params });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener usuarios',
            };
        }
    },

    /**
     * Obtener un usuario específico
     */
    getUser: async (id) => {
        try {
            const response = await api.get(`/users/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener usuario',
            };
        }
    },

    /**
     * Crear nuevo usuario
     */
    createUser: async (userData) => {
        try {
            const response = await api.post('/users', userData);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al crear usuario',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Actualizar usuario
     */
    updateUser: async (id, userData) => {
        try {
            const response = await api.put(`/users/${id}`, userData);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al actualizar usuario',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Eliminar usuario
     */
    deleteUser: async (id) => {
        try {
            const response = await api.delete(`/users/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al eliminar usuario',
            };
        }
    },

    /**
     * Asignar sucursales a un usuario
     */
    assignBranches: async (userId, branchIds) => {
        try {
            const response = await api.post(`/users/${userId}/branches`, {
                branch_ids: branchIds,
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al asignar sucursales',
            };
        }
    },

    /**
     * Remover sucursal de un usuario
     */
    removeBranch: async (userId, branchId) => {
        try {
            const response = await api.delete(`/users/${userId}/branches/${branchId}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al remover sucursal',
            };
        }
    },

    /**
     * Obtener sucursales del usuario
     */
    getUserBranches: async (userId) => {
        try {
            const response = await api.get(`/users/${userId}/branches`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener sucursales',
            };
        }
    },
};

export default userService;