import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true,
});

// Interceptor para agregar el token
api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor para manejar errores de sesión
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401) {
            const code = error.response?.data?.code;

            if (code === 'SESSION_EXPIRED' || code === 'INVALID_SESSION') {
                // Sesión expirada o inválida - redirigir a login
                authService.clearSession();
                if (!window.location.pathname.includes('/login')) {
                    window.location.href = '/login';
                }
            }
        } else if (error.response?.status === 403) {
            const code = error.response?.data?.code;

            if (code === 'REQUIRES_VERIFICATION') {
                // Requiere verificación de dispositivo
                const sessionId = error.response.data.data.session_id;
                sessionStorage.setItem('pending_session_id', sessionId);
                if (!window.location.pathname.includes('/verify-device')) {
                    window.location.href = '/verify-device';
                }
            } else if (code === 'EMAIL_NOT_VERIFIED') {
                // Email no verificado - solo redirigir si NO estamos ya en /verify
                if (!window.location.pathname.includes('/verify')) {
                    console.log('📧 Email no verificado, redirigiendo a /verify');
                    window.location.href = '/verify';
                }
                // Si ya estamos en /verify, no hacer nada (dejar que el error se propague)
            }
        }

        return Promise.reject(error);
    }
);

const authService = {
    /**
     * Registrar nuevo usuario
     */
    register: async (userData) => {
        try {
            const response = await api.post('/auth/register', {
                name: userData.fullname,
                email: userData.email,
                password: userData.password,
                password_confirmation: userData.confirmPassword,
                role: userData.role || 'user',
            });

            if (response.data.success) {
                authService.setSession(response.data.data);
            }

            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al registrar usuario',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Iniciar sesión
     */
    login: async (credentials) => {
        try {
            const response = await api.post('/auth/login', {
                email: credentials.user,
                password: credentials.password,
            });

            if (response.data.success) {
                const data = response.data.data;

                // Si requiere verificación, guardar info temporal
                if (data.requires_verification) {
                    sessionStorage.setItem('pending_session_id', data.session.id);
                    sessionStorage.setItem('temp_token', data.access_token);
                    return {
                        ...response.data,
                        requires_verification: true,
                    };
                }

                // Sesión normal - GUARDAR TOKEN INMEDIATAMENTE
                authService.setSession(data);

                // Verificar que se guardó correctamente
                console.log('Token guardado:', sessionStorage.getItem('access_token'));
            }

            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al iniciar sesión',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Cerrar sesión
     */
    logout: async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        } finally {
            authService.clearSession();
        }
    },

    /**
     * Obtener usuario actual
     */
    getCurrentUser: async () => {
        try {
            const response = await api.get('/auth/me');

            if (response.data.success) {
                const user = response.data.data.user;
                sessionStorage.setItem('user', JSON.stringify(user));
                return user;
            }
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener usuario',
            };
        }
    },

    /**
     * Validar sesión actual
     */
    validateSession: async () => {
        try {
            const response = await api.get('/auth/validate-session');
            return response.data;
        } catch (error) {
            return {
                success: false,
                valid: false,
                reason: error.response?.data?.code || 'unknown',
            };
        }
    },

    /**
     * Enviar código de verificación para sesión
     */
    sendSessionVerification: async (sessionId) => {
        try {
            const response = await api.post('/auth/send-session-verification', {
                session_id: sessionId,
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al enviar código',
            };
        }
    },

    /**
     * Verificar código de sesión
     */
    verifySession: async (sessionId, code, rememberDevice = false) => {
        try {
            const response = await api.post('/auth/verify-session', {
                session_id: sessionId,
                code,
                remember_device: rememberDevice,
            });

            if (response.data.success) {
                // Mover token temporal a definitivo
                const tempToken = sessionStorage.getItem('temp_token');
                if (tempToken) {
                    sessionStorage.setItem('access_token', tempToken);
                    sessionStorage.removeItem('temp_token');
                }
                sessionStorage.removeItem('pending_session_id');
            }

            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Código inválido',
                attempts_left: error.response?.data?.attempts_left,
            };
        }
    },

    /**
     * Obtener sesiones activas
     */
    getActiveSessions: async () => {
        try {
            const response = await api.get('/auth/sessions');
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al obtener sesiones',
            };
        }
    },

    /**
     * Revocar sesión específica
     */
    revokeSession: async (sessionId) => {
        try {
            const response = await api.delete(`/auth/sessions/${sessionId}`);
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al revocar sesión',
            };
        }
    },

    /**
     * Revocar todas las sesiones excepto la actual
     */
    revokeAllSessions: async () => {
        try {
            const response = await api.post('/auth/sessions/revoke-all');
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al revocar sesiones',
            };
        }
    },

    /**
     * Guardar sesión
     */
    setSession: (data) => {
        sessionStorage.setItem('access_token', data.access_token);
        sessionStorage.setItem('user', JSON.stringify(data.user));
        if (data.session) {
            sessionStorage.setItem('session_info', JSON.stringify(data.session));
        }
    },

    /**
     * Limpiar sesión
     */
    clearSession: () => {
        sessionStorage.removeItem('access_token');
        sessionStorage.removeItem('user');
        sessionStorage.removeItem('session_info');
        sessionStorage.removeItem('pending_session_id');
        sessionStorage.removeItem('temp_token');
    },

    /**
     * Verificar si está autenticado
     */
    isAuthenticated: () => {
        return !!sessionStorage.getItem('access_token');
    },

    /**
     * Obtener usuario del storage
     */
    getUser: () => {
        const user = sessionStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    /**
     * Obtener token
     */
    getToken: () => {
        return sessionStorage.getItem('access_token');
    },

    /**
     * Obtener información de sesión
     */
    getSessionInfo: () => {
        const info = sessionStorage.getItem('session_info');
        return info ? JSON.parse(info) : null;
    },

    /**
     * Obtener ID de sesión pendiente
     */
    getPendingSessionId: () => {
        return sessionStorage.getItem('pending_session_id');
    },
};

export default authService;
export { api };