import { useState, useEffect } from 'react';
import emailVerificationService from '../services/emailVerificationService';
import authService from '../services/authServices';

export const useEmailVerification = () => {
    const [code, setCode] = useState(['', '', '', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [attempts, setAttempts] = useState(5);
    const [timeRemaining, setTimeRemaining] = useState(60);
    const [canResend, setCanResend] = useState(false);

    // Obtener email del usuario actual
    const user = authService.getUser();
    const email = user?.email || '';

    // Countdown para reenviar código
    useEffect(() => {
        if (timeRemaining > 0) {
            const timer = setTimeout(() => {
                setTimeRemaining(prev => prev - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else {
            setCanResend(true);
        }
    }, [timeRemaining]);

    /**
     * Actualizar un dígito del código
     */
    const updateCode = (index, value) => {
        // Solo permitir números
        if (value && !/^\d$/.test(value)) return;

        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);
        setError('');
    };

    /**
     * Limpiar código
     */
    const clearCode = () => {
        setCode(['', '', '', '', '', '']);
        setError('');
    };

    /**
     * Verificar código
     */
    const verifyCode = async () => {
        const verificationCode = code.join('');

        if (verificationCode.length !== 6) {
            setError('Por favor ingresa el código completo');
            return { success: false, message: 'Código incompleto' };
        }

        setIsLoading(true);
        setError('');

        try {
            const result = await emailVerificationService.verifyEmail(email, verificationCode);

            if (result.success) {
                return { success: true, message: 'Email verificado exitosamente' };
            }

            return result;
        } catch (err) {
            setError(err.message || 'Código inválido');
            setAttempts(err.attempts_left !== undefined ? err.attempts_left : attempts - 1);
            clearCode();
            return { success: false, message: err.message };
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Reenviar código
     */
    const resendCode = async () => {
        if (!canResend) {
            setError(`Espera ${timeRemaining} segundos para reenviar`);
            return { success: false, message: 'Debes esperar antes de reenviar' };
        }

        setIsLoading(true);
        setError('');

        try {
            const result = await emailVerificationService.resendVerificationCode(email);

            if (result.success) {
                // Reiniciar timer y intentos
                setTimeRemaining(60);
                setCanResend(false);
                setAttempts(5);
                clearCode();
                return { success: true, message: 'Código reenviado exitosamente' };
            }

            return result;
        } catch (err) {
            setError(err.message || 'Error al reenviar código');
            return { success: false, message: err.message };
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Enviar código inicial (llamar al montar el componente)
     */
    const sendInitialCode = async () => {
        setIsLoading(true);
        setError('');

        try {
            const result = await emailVerificationService.sendVerificationCode(email);

            if (result.success) {
                setTimeRemaining(60);
                return { success: true, message: 'Código enviado' };
            }

            return result;
        } catch (err) {
            setError(err.message || 'Error al enviar código');
            return { success: false, message: err.message };
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Formatear tiempo restante
     */
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return {
        email,
        code,
        isLoading,
        error,
        timeRemaining,
        attempts,
        canResend,
        verifyCode,
        resendCode,
        sendInitialCode,
        updateCode,
        clearCode,
        formatTime,
    };
};