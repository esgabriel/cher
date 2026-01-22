import React, { useState } from 'react';

/**
 * Input de contraseña reutilizable con:
 * - Icono de candado
 * - Toggle show/hide password
 * - Variante para confirmación
 */
const PasswordInput = ({
                           id = 'password',
                           label = 'Password',
                           value,
                           onChange,
                           placeholder = "Password",
                           required = false,
                           disabled = false,
                           showStrength = false,
                           showConfirmIcon = false
                       }) => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    // Icono para password normal
    const LockIcon = () => (
        <svg viewBox="0 0 24 24" fill="none">
            <path
                d="M7 11V8a5 5 0 0 1 10 0v3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <path
                d="M6 11h12v10H6z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
            />
        </svg>
    );

    // Icono para confirmación (con check)
    const LockCheckIcon = () => (
        <svg viewBox="0 0 24 24" fill="none">
            <path
                d="M7 11V8a5 5 0 0 1 10 0v3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <path
                d="M6 11h12v10H6z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path
                d="M9 16l2 2 4-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );

    return (
        <div className="field">
            <label className="label" htmlFor={id}>
                {label}
            </label>

            <div className="ds-field__control">
                <span className="ds-field__icon" aria-hidden="true">
                    {showConfirmIcon ? <LockCheckIcon /> : <LockIcon />}
                </span>

                <input
                    className="input ds-input--icon"
                    id={id}
                    name={id}
                    type={showPassword ? "text" : "password"}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    required={required}
                    disabled={disabled}
                    autoComplete={showConfirmIcon ? "new-password" : "current-password"}
                />

                {/* Toggle mostrar/ocultar contraseña */}
                <button
                    type="button"
                    className="ds-field__toggle"
                    onClick={togglePasswordVisibility}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    tabIndex="-1"
                    style={{
                        position: 'absolute',
                        right: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '4px',
                        color: 'var(--muted)',
                        width: '20px',
                        height: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    {showPassword ? (
                        // Icono ojo cerrado
                        <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                            <path
                                d="M3 3l18 18M10.5 10.7a2.5 2.5 0 0 0 3.5 3.5m-6.8-1.4C5.7 11.5 4.7 10.2 4 9c1.5-2.8 4.5-5 8-5 1.1 0 2.2.2 3.2.6m2.1 1.9c1.3 1 2.4 2.4 3.2 3.9-1.5 2.8-4.5 5-8 5-.9 0-1.7-.1-2.5-.4"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    ) : (
                        // Icono ojo abierto
                        <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                            <path
                                d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinejoin="round"
                            />
                            <circle
                                cx="12"
                                cy="12"
                                r="3"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                        </svg>
                    )}
                </button>
            </div>
        </div>
    );
};

export default PasswordInput;