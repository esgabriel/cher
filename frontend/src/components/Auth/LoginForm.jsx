import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import FormLinks from './FormLinks';
import { validateEmail } from '../../utils/validator';

const LoginForm = () => {
    const navigate = useNavigate();
    const { login, isLoading: authLoading, getDashboardRoute, isEmailVerified, isUserApproved } = useAuth();

    const [formData, setFormData] = useState({
        user: '',
        password: ''
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.user) {
            newErrors.user = 'Email is required';
        } else if (!validateEmail(formData.user)) {
            newErrors.user = 'Invalid email format';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) return;

        setErrors({});

        try {
            await login(formData);

            // Verificar si el email está verificado
            if (!isEmailVerified()) {
                localStorage.setItem('verification_email', formData.user);
                navigate('/verify');
                return;
            }

            // Verificar si el usuario está aprobado
            if (!isUserApproved()) {
                navigate('/validation');
                return;
            }

            // Redirigir al dashboard correcto según el rol
            const dashboardRoute = getDashboardRoute();
            navigate(dashboardRoute);

        } catch (error) {
            console.error('Login error:', error);

            if (error.errors) {
                setErrors(error.errors);
            } else {
                setErrors({
                    submit: error.message || 'Invalid credentials. Please try again.'
                });
            }
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !authLoading) {
            handleSubmit();
        }
    };

    return (
        <section className="auth" aria-label="Login form">
            <article className="card auth-card">
                <header className="card__header">
                    <div className="auth-card__title">
                        <h2 className="card__title">Iniciar sesión</h2>
                    </div>
                </header>

                <div className="card__body">
                    <div className="form">
                        <div className="field">
                            <label className="label" htmlFor="user">
                                Usuario
                            </label>
                            <input
                                className={`input ${errors.user ? 'input--error' : ''}`}
                                id="user"
                                name="user"
                                type="email"
                                placeholder="usuario01@empresa.com"
                                value={formData.user}
                                onChange={handleChange}
                                onKeyPress={handleKeyPress}
                                disabled={authLoading}
                                autoComplete="email"
                            />
                            {errors.user && (
                                <span className="field__error">{errors.user}</span>
                            )}
                        </div>

                        <div className="field">
                            <label className="label" htmlFor="password">
                                Contraseña
                            </label>
                            <input
                                className={`input ${errors.password ? 'input--error' : ''}`}
                                id="password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                onKeyPress={handleKeyPress}
                                disabled={authLoading}
                                autoComplete="current-password"
                            />
                            {errors.password && (
                                <span className="field__error">{errors.password}</span>
                            )}
                        </div>

                        {errors.submit && (
                            <div className="alert alert--danger" role="alert">
                                {errors.submit}
                            </div>
                        )}

                        <button
                            className={`btn btn--block ${authLoading ? 'is-loading' : ''}`}
                            type="button"
                            onClick={handleSubmit}
                            disabled={authLoading}
                        >
                            {!authLoading && 'Entrar'}
                        </button>

                        <FormLinks />
                    </div>
                </div>
            </article>
        </section>
    );
};

export default LoginForm;