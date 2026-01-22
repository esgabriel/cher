
import { api } from './authServices';

/**
 * Servicio para manejar operaciones de Datasets
 */
const datasetService = {
    /**
     * Obtener todos los datasets del usuario autenticado
     */
    getAll: async () => {
        try {
            const response = await api.get('/datasets');
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener datasets',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Obtener un dataset específico por ID
     */
    getById: async (id) => {
        try {
            const response = await api.get(`/datasets/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener dataset',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Crear un nuevo dataset
     */
    create: async (datasetData) => {
        try {
            const response = await api.post('/datasets', datasetData);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al crear dataset',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Actualizar un dataset existente
     */
    update: async (id, datasetData) => {
        try {
            const response = await api.put(`/datasets/${id}`, datasetData);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al actualizar dataset',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Eliminar un dataset
     */
    delete: async (id) => {
        try {
            const response = await api.delete(`/datasets/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al eliminar dataset',
                errors: error.response?.data?.errors || {},
            };
        }
    },
};

/**
 * Servicio para manejar operaciones de Dataset Details
 */
const datasetDetailService = {
    /**
     * Obtener todos los registros de un dataset específico
     */
    getByDataset: async (datasetId, page = 1, perPage = 50) => {
        try {
            const response = await api.get(`/dataset-details/dataset/${datasetId}`, {
                params: { page, per_page: perPage }
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener registros',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Insertar múltiples registros en bulk (para nuevo dataset)
     */
    bulkInsert: async (records) => {
        try {
            const response = await api.post('/dataset-details/bulk', { records });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al insertar registros',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Upsert registros (actualizar si existe, insertar si no existe)
     * Se usa para datasets existentes
     */
    upsert: async (datasetId, records) => {
        try {
            const response = await api.post('/dataset-details/upsert', {
                dataset_id: datasetId,
                records
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al actualizar registros',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Eliminar un registro específico
     */
    delete: async (id) => {
        try {
            const response = await api.delete(`/dataset-details/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al eliminar registro',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Buscar registros con filtros
     */
    search: async (datasetId, filters = {}, page = 1, perPage = 50) => {
        try {
            const response = await api.post(`/dataset-details/search`, {
                dataset_id: datasetId,
                filters,
                page,
                per_page: perPage
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al buscar registros',
                errors: error.response?.data?.errors || {},
            };
        }
    },
};

/**
 * Servicio para manejar búsquedas guardadas (queries_datasets)
 */
const savedQueryService = {
    /**
     * Obtener todas las búsquedas guardadas del usuario
     */
    getAll: async () => {
        try {
            const response = await api.get('/saved-queries');
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener búsquedas guardadas',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Obtener búsquedas guardadas por dataset
     */
    getByDataset: async (datasetId) => {
        try {
            const response = await api.get(`/saved-queries/dataset/${datasetId}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener búsquedas guardadas',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Guardar una nueva búsqueda
     */
    save: async (datasetId, query, title = null) => {
        try {
            const response = await api.post('/saved-queries', {
                dataset_id: datasetId,
                query,
                title
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al guardar búsqueda',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Eliminar una búsqueda guardada
     */
    delete: async (id) => {
        try {
            const response = await api.delete(`/saved-queries/${id}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al eliminar búsqueda',
                errors: error.response?.data?.errors || {},
            };
        }
    },
};

export { datasetService, datasetDetailService, savedQueryService };