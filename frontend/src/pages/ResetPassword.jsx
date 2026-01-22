import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AuthLayout from "../layouts/AuthLayout.jsx";
import PasswordInput from "../components/Auth/PasswordInput.jsx";
import PasswordRules from "../components/Auth/PasswordRules.jsx";
import {validatePassword} from "../utils/validator.js";

const ResetPassword = () => {
    const [passwords, setPasswords] = useState({
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [validationRules, setValidationRules] = useState({
        minLength: false,
        uppercase: false,
        number: false,
        special: false
    });

    const { token } = useParams(); // Token del link de reset
    const navigate = useNavigate();

    // Establecer data-page en el body
    useEffect(() => {
        document.body.setAttribute('data-page', 'reset-password');
        return () => {
            document.body.removeAttribute('data-page');
        };
    }, []);

    // Validar password en tiempo real
    useEffect(() => {
        const rules = validatePassword(passwords.newPassword);
        setValidationRules(rules);
    }, [passwords.newPassword]);

    const handleChange = (field, value) => {
        setPasswords(prev => ({
            ...prev,
            [field]: value
        }));
        setStatus({ type: '', message: '' }); // Limpiar errores previos
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validaciones
        if (!passwords.newPassword || !passwords.confirmPassword) {
            setStatus({
                type: 'error',
                message: 'Please fill in all fields'
            });
            return;
        }

        if (passwords.newPassword !== passwords.confirmPassword) {
            setStatus({
                type: 'error',
                message: 'Passwords do not match'
            });
            return;
        }

        // Validar todas las reglas
        const allRulesValid = Object.values(validationRules).every(rule => rule);
        if (!allRulesValid) {
            setStatus({
                type: 'error',
                message: 'Please meet all password requirements'
            });
            return;
        }

        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            // Simular llamada API
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Aquí va tu lógica real de API
            // const response = await api.resetPassword({
            //     token,
            //     newPassword: passwords.newPassword
            // });

            setStatus({
                type: 'success',
                message: 'Password reset successfully! Redirecting to login...'
            });

            // Redirigir al login después de 2 segundos
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (error) {
            setStatus({
                type: 'error',
                message: 'Failed to reset password. The link may have expired.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout showContext={false}>
            <div className="page page--auth">
                <div className="container">
                    <section className="auth-single" aria-label="Reset password">
                        <article className="card auth-card">
                            <header className="card__header">
                                <h1 className="card__title auth-title">
                                    Create a new password
                                </h1>
                                <p className="auth-subtitle">
                                    Enter your new password below to reset your account.
                                </p>
                            </header>

                            <div className="card__body">
                                <form className="form" onSubmit={handleSubmit}>
                                    <PasswordInput
                                        id="newPassword"
                                        label="New Password"
                                        value={passwords.newPassword}
                                        onChange={(e) => handleChange('newPassword', e.target.value)}
                                        placeholder="New Password"
                                        showStrength={true}
                                        required
                                    />

                                    <PasswordInput
                                        id="confirmPassword"
                                        label="Confirm New Password"
                                        value={passwords.confirmPassword}
                                        onChange={(e) => handleChange('confirmPassword', e.target.value)}
                                        placeholder="Confirm New Password"
                                        showConfirmIcon={true}
                                        required
                                    />

                                    <PasswordRules
                                        rules={validationRules}
                                    />

                                    {status.message && (
                                        <div
                                            className={`alert ${
                                                status.type === 'success'
                                                    ? 'alert--success'
                                                    : 'alert--danger'
                                            }`}
                                            role="alert"
                                        >
                                            <span className={`alert__${
                                                status.type === 'success' ? 'check' : 'warn'
                                            }`} />
                                            {status.message}
                                        </div>
                                    )}

                                    <button
                                        className={`btn btn--block ${loading ? 'is-loading' : ''}`}
                                        type="submit"
                                        disabled={loading}
                                    >
                                        {loading ? '' : 'Reset Password'}
                                    </button>
                                </form>

                            </div>
                        </article>
                    </section>
                </div>
            </div>
        </AuthLayout>
    );
};

export default ResetPassword;