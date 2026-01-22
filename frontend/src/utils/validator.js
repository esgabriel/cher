/**
 * Valida una contraseña según las reglas de seguridad
 * @param {string} password - Contraseña a validar
 * @returns {object} - Objeto con el estado de cada regla
 */
export const validatePassword = (password) => {
    return {
        minLength: password.length >= 12,
        uppercase: /[A-Z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };
};

/**
 * Verifica si todas las reglas de contraseña se cumplen
 * @param {object} rules - Objeto de reglas desde validatePassword
 * @returns {boolean}
 */
export const isPasswordValid = (rules) => {
    return Object.values(rules).every(rule => rule);
};

/**
 * Valida formato de email
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Valida que dos contraseñas coincidan
 * @param {string} password1
 * @param {string} password2
 * @returns {boolean}
 */
export const passwordsMatch = (password1, password2) => {
    return password1 === password2 && password1.length > 0;
};

/**
 * Calcula la fuerza de la contraseña (0-100)
 * @param {string} password
 * @returns {number} - Score de 0 a 100
 */
export const calculatePasswordStrength = (password) => {
    let strength = 0;

    if (password.length >= 8) strength += 20;
    if (password.length >= 12) strength += 20;
    if (password.length >= 16) strength += 10;

    if (/[a-z]/.test(password)) strength += 10;
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 10;

    return Math.min(strength, 100);
};

/**
 * Obtiene el label de fuerza de contraseña
 * @param {number} strength - Score de 0 a 100
 * @returns {object} - { label, color }
 */
export const getPasswordStrengthLabel = (strength) => {
    if (strength >= 80) {
        return { label: 'Strong', color: 'var(--success)' };
    } else if (strength >= 60) {
        return { label: 'Good', color: '#f2c059' };
    } else if (strength >= 40) {
        return { label: 'Fair', color: '#f97316' };
    } else if (strength > 0) {
        return { label: 'Weak', color: 'var(--danger)' };
    }
    return { label: '', color: 'var(--muted)' };
};

export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};