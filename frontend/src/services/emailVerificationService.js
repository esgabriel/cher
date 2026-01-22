import { api } from './authServices';

const emailVerificationService = {
    /**
     * Enviar código de verificación al email
     */
    sendVerificationCode: async (email) => {
        try {
            const response = await api.post('/email/send-verification-code', {
                email: email,
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al enviar código',
                errors: error.response?.data?.errors || {},
            };
        }
    },

    /**
     * Verificar código de email
     */
    verifyEmail: async (email, code) => {
        try {
            const response = await api.post('/email/verify-email', {
                email: email,
                code: code,
            });

            if (response.data.success) {
                // Actualizar usuario en sessionStorage
                const user = JSON.parse(sessionStorage.getItem('user') || '{}');
                user.email_verified_at = new Date().toISOString();
                sessionStorage.setItem('user', JSON.stringify(user));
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
     * Reenviar código de verificación
     */
    resendVerificationCode: async (email) => {
        try {
            const response = await api.post('/email/resend-verification-code', {
                email: email,
            });
            return response.data;
        } catch (error) {
            throw {
                success: false,
                message: error.response?.data?.message || 'Error al reenviar código',
            };
        }
    },
};

export default emailVerificationService;