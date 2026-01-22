import React, {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import authService from "../services/authServices.js";

const RegisterPage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = "Data Share - Registro";
        document.body.setAttribute('data-page', 'register');
        return () => document.body.removeAttribute('data-page');
    }, []);

    const [formData, setFormData] = useState({
        invite: 'INV-4K7Q-92A1',
        fullname: '',
        email: '',
        role: 'user', // Este es el valor que enviamos al backend
        password: '',
        confirmPassword: ''
    });
    const [agreements, setAgreements] = useState({
        terms: false,
        audit: false
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Limpiar error del campo al escribir
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleCheckbox = (name) => {
        setAgreements(prev => ({ ...prev, [name]: !prev[name] }));
        if (errors.agreements) {
            setErrors(prev => ({ ...prev, agreements: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.invite.trim()) {
            newErrors.invite = 'El código de invitación es requerido';
        }

        if (!formData.fullname.trim()) {
            newErrors.fullname = 'El nombre completo es requerido';
        }

        if (!formData.email) {
            newErrors.email = 'El correo electrónico de trabajo es requerido';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Formato de correo electrónico inválido';
        }

        if (!formData.password) {
            newErrors.password = 'La contraseña es requerida';
        } else if (formData.password.length < 8) {
            newErrors.password = 'La contraseña debe tener al menos 8 caracteres';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        }

        if (!agreements.terms) {
            newErrors.agreements = 'Debes aceptar los Términos y Privacidad';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) return;

        setIsLoading(true);
        setErrors({}); // Limpiar errores previos

        try {
            // Llamar al servicio de autenticación
            const response = await authService.register(formData);

            if (response.success) {
                console.log('Registration successful:', response.data.user);

                // El token ya está guardado en localStorage por authService
                // Guardar email para la página de verificación
                localStorage.setItem('verification_email', formData.email);

                // Enviar código de verificación automáticamente
                try {
                    await authService.sendVerificationCode(formData.email);
                    console.log('Verification code sent');
                } catch (emailError) {
                    console.error('Error sending verification code:', emailError);
                    // Continuamos aunque falle el envío del código
                }

                // Navegar a página de verificación de email
                navigate('/verify');
            }
        } catch (error) {
            console.error('Registration error:', error);

            // Manejar errores del backend
            if (error.errors) {
                // Errores de validación del backend
                const backendErrors = {};

                Object.keys(error.errors).forEach(key => {
                    // Mapear el campo 'name' del backend a 'fullname' del frontend
                    if (key === 'name') {
                        backendErrors.fullname = Array.isArray(error.errors[key])
                            ? error.errors[key][0]
                            : error.errors[key];
                    } else {
                        backendErrors[key] = Array.isArray(error.errors[key])
                            ? error.errors[key][0]
                            : error.errors[key];
                    }
                });

                setErrors(backendErrors);
            } else {
                // Error general
                setErrors({
                    submit: error.message || 'Registro fallido. Por favor, inténtalo de nuevo.'
                });
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !isLoading) {
            handleSubmit();
        }
    };

    return (
        <AuthLayout pageTitle="Register">
            <div className="register-layout">
                {/* LEFT / INFO */}
                <section className="intro card card--hero intro--register" aria-label="Contexto de creación de cuenta">
                    <h1 className="intro__title">Crea tu cuenta</h1>
                    <p className="intro__subtitle">Acceso solo por invitación • aplicación de políticas • actividad registrada</p>

                    <ul className="feature-list" aria-label="Aspectos destacados de acceso">
                        <li className="feature">
              <span className="feature__icon" aria-hidden="true">
                <svg className="icon" viewBox="0 0 24 24" fill="none">
                  <path d="M22 11.1V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M22 4 12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
                            <div>
                                <div className="feature__title">Invitación requerida</div>
                                <div className="feature__desc">Debes tener un código de espacio de trabajo de tu administrador.</div>
                            </div>
                        </li>

                        <li className="feature">
              <span className="feature__icon" aria-hidden="true">
                <svg className="icon" viewBox="0 0 24 24" fill="none">
                  <path d="M22 11.1V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M22 4 12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
                            <div>
                                <div className="feature__title">Acceso basado en roles</div>
                                <div className="feature__desc">Tus permisos se asignan automáticamente.</div>
                            </div>
                        </li>

                        <li className="feature">
              <span className="feature__icon" aria-hidden="true">
                <svg className="icon" viewBox="0 0 24 24" fill="none">
                  <path d="M22 11.1V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M22 4 12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
                            <div>
                                <div className="feature__title">Registro de auditoría</div>
                                <div className="feature__desc">Los registros y eventos de acceso quedan registrados.</div>
                            </div>
                        </li>

                        <li className="feature">
              <span className="feature__icon" aria-hidden="true">
                <svg className="icon" viewBox="0 0 24 24" fill="none">
                  <path d="M22 11.1V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M22 4 12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
                            <div>
                                <div className="feature__title">Encriptación</div>
                                <div className="feature__desc">Los datos están protegidos en tránsito y en reposo.</div>
                            </div>
                        </li>
                    </ul>

                    <div className="callout" role="note" aria-label="Aviso de seguridad">
            <span className="callout__icon" aria-hidden="true">
              <svg className="icon" viewBox="0 0 24 24" fill="none">
                <path d="M7 11V8a5 5 0 0 1 10 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M6 11h12v10H6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
            </span>
                        <div>
                            <div className="callout__title">Aviso de seguridad</div>
                            <div className="callout__desc">Usa una contraseña única. Siguiente paso: OTP por correo.</div>
                        </div>
                    </div>
                </section>

                {/* RIGHT / FORM */}
                <section className="auth" aria-label="Formulario de registro">
                    <article className="card auth-card">
                        <header className="card__header">
                            <div className="card__title-row">
                                <h2 className="card__title">Registro</h2>
                            </div>
                            <p className="card__subtitle">Invitación requerida • verificación de correo electrónico</p>
                            <p className="card__desc">Usa los detalles de invitación proporcionados por tu administrador.</p>
                        </header>

                        <div className="card__body">
                            <div className="form">
                                <div className="field">
                                    <label className="label" htmlFor="invite">
                                        Código de invitación / espacio de trabajo
                                    </label>
                                    <input
                                        className="input"
                                        id="invite"
                                        name="invite"
                                        type="text"
                                        value={formData.invite}
                                        onChange={handleChange}
                                        autoComplete="one-time-code"
                                        readOnly
                                        disabled={isLoading}
                                    />
                                    {errors.invite && (
                                        <span style={{ display: 'block', marginTop: '4px', fontSize: '12px', color: 'var(--danger)' }}>
                      {errors.invite}
                    </span>
                                    )}
                                </div>

                                <div className="field">
                                    <label className="label" htmlFor="fullname">
                                        Nombre completo
                                    </label>
                                    <input
                                        className={`input ${errors.fullname ? 'input--error' : ''}`}
                                        id="fullname"
                                        name="fullname"
                                        type="text"
                                        placeholder="Usuario 01"
                                        value={formData.fullname}
                                        onChange={handleChange}
                                        onKeyPress={handleKeyPress}
                                        autoComplete="name"
                                        disabled={isLoading}
                                    />
                                    {errors.fullname && (
                                        <span style={{ display: 'block', marginTop: '4px', fontSize: '12px', color: 'var(--danger)' }}>
                      {errors.fullname}
                    </span>
                                    )}
                                </div>

                                <div className="field">
                                    <label className="label" htmlFor="email">
                                        Correo electrónico de trabajo
                                    </label>
                                    <input
                                        className={`input ${errors.email ? 'input--error' : ''}`}
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="usuario01@empresa.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        onKeyPress={handleKeyPress}
                                        autoComplete="email"
                                        disabled={isLoading}
                                    />
                                    {errors.email && (
                                        <span style={{ display: 'block', marginTop: '4px', fontSize: '12px', color: 'var(--danger)' }}>
                      {errors.email}
                    </span>
                                    )}
                                </div>

                                <div className="field">
                                    <label className="label" htmlFor="role">
                                        Rol (asignado)
                                    </label>
                                    <input
                                        className="input input--readonly"
                                        id="role"
                                        name="role"
                                        type="text"
                                        value="Analista • Exportador"
                                        readOnly
                                        aria-readonly="true"
                                        disabled={isLoading}
                                    />
                                    <input type="hidden" name="role" value="user" />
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
                                        placeholder="••••••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        onKeyPress={handleKeyPress}
                                        autoComplete="new-password"
                                        disabled={isLoading}
                                    />
                                    {errors.password && (
                                        <span style={{ display: 'block', marginTop: '4px', fontSize: '12px', color: 'var(--danger)' }}>
                      {errors.password}
                    </span>
                                    )}
                                </div>

                                <div className="field">
                                    <label className="label" htmlFor="confirmPassword">
                                        Confirmar contraseña
                                    </label>
                                    <input
                                        className={`input ${errors.confirmPassword ? 'input--error' : ''}`}
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type="password"
                                        placeholder="••••••••••••"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        onKeyPress={handleKeyPress}
                                        autoComplete="new-password"
                                        disabled={isLoading}
                                    />
                                    {errors.confirmPassword && (
                                        <span style={{ display: 'block', marginTop: '4px', fontSize: '12px', color: 'var(--danger)' }}>
                      {errors.confirmPassword}
                    </span>
                                    )}
                                </div>

                                <p className="form-help">8+ caracteres • mayúsculas/minúsculas • número recomendado</p>

                                <div className="checks" role="group" aria-label="Acuerdos">
                                    <label className="check">
                                        <input
                                            className="check__input"
                                            type="checkbox"
                                            checked={agreements.terms}
                                            onChange={() => handleCheckbox('terms')}
                                            disabled={isLoading}
                                        />
                                        <span className="check__text">
                      Acepto los <a className="link" href="#">Términos y Privacidad</a>
                    </span>
                                    </label>

                                    <label className="check">
                                        <input
                                            className="check__input"
                                            type="checkbox"
                                            checked={agreements.audit}
                                            onChange={() => handleCheckbox('audit')}
                                            disabled={isLoading}
                                        />
                                        <span className="check__text">Registro de auditoría reconocido</span>
                                    </label>
                                </div>

                                {errors.agreements && (
                                    <span style={{ display: 'block', marginTop: '4px', fontSize: '12px', color: 'var(--danger)' }}>
                    {errors.agreements}
                  </span>
                                )}

                                {errors.submit && (
                                    <div className="alert alert--danger" role="alert">
                                        <span className="alert__warn"></span>
                                        <div>{errors.submit}</div>
                                    </div>
                                )}

                                <button
                                    className={`btn btn--block ${isLoading ? 'is-loading' : ''}`}
                                    type="button"
                                    onClick={handleSubmit}
                                    disabled={isLoading}
                                >
                                    {!isLoading && 'Crear cuenta'}
                                </button>
                            </div>
                        </div>

                        <footer className="card__footer">
                            <div className="callout audit-callout" aria-label="Registro de auditoría activado">
                <span className="callout__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none">
                    <path d="M7 11V8a5 5 0 0 1 10 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M6 11h12v10H6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>
                </span>
                                <div>
                                    <div className="callout__title">Registro de auditoría ACTIVADO</div>
                                    <div className="callout__desc">OTP por correo siguiente paso.</div>
                                </div>
                            </div>
                        </footer>
                    </article>
                </section>
            </div>
        </AuthLayout>
    );
};

export default RegisterPage;