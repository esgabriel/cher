import React, { useState, useEffect } from 'react';
import AuthLayout from "../layouts/AuthLayout.jsx";
import EmailInput from "../components/Auth/EmailInput.jsx";


const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    // Establecer data-page en el body
    useEffect(() => {
        document.title = "Data Share - Recuperación de contraseña";
        document.body.setAttribute('data-page', 'forgot-password');
        return () => {
            document.body.removeAttribute('data-page');
        };
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            setStatus({ type: 'error', message: 'Please enter your email address' });
            return;
        }

        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            // Simular llamada API
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Aquí la lógica real de API
            // const response = await api.forgotPassword({ email });

            setStatus({
                type: 'success',
                message: 'Password reset link sent! Check your email.'
            });
            setEmail('');
        } catch (error) {
            setStatus({
                type: 'error',
                message: 'Failed to send reset link. Please try again.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout showContext={false}>
            <div className="page page--auth">
                <div className="container">
                    <section className="auth-single" aria-label="Password recovery">
                        <article className="card auth-card">
                            <header className="card__header">
                                <h1 className="card__title auth-title">
                                    ¿Olvidaste tu contraseña?
                                </h1>
                                <p className="auth-subtitle">
                                    Ingrese su dirección de correo electrónico a continuación para recibir un enlace de restablecimiento de contraseña.
                                </p>
                            </header>

                            <div className="card__body">
                                <form className="form" onSubmit={handleSubmit}>
                                    <EmailInput
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="usuario@empresa.com"
                                        required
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
                                        {loading ? '' : 'Enviar'}
                                    </button>

                                    <div className="form-links" aria-label="Account links">
                                        <a className="link" href="/login">
                                            Regresar
                                        </a>
                                    </div>
                                </form>

                            </div>
                        </article>
                    </section>
                </div>
            </div>
        </AuthLayout>
    );
};

export default ForgotPassword;