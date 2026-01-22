import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import { useEmailVerification } from '../hooks/useEmailVerification';

const VerifyEmailPage = () => {
    const navigate = useNavigate();
    const inputRefs = useRef([]);
    const hasInitialized = useRef(false);

    const {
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
    } = useEmailVerification();

    // Enviar código inicial solo una vez al montar
    useEffect(() => {
        if (!hasInitialized.current && email) {
            hasInitialized.current = true;
            sendInitialCode();
        }
    }, [email]);

    // Auto-focus primer input vacío al cargar
    useEffect(() => {
        const firstEmpty = code.findIndex(c => !c);
        if (firstEmpty !== -1) {
            inputRefs.current[firstEmpty]?.focus();
        } else {
            inputRefs.current[0]?.focus();
        }
    }, []);

    const handleChange = (index, value) => {
        updateCode(index, value);

        // Auto-focus siguiente input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Backspace: borrar y mover al anterior
        if (e.key === 'Backspace') {
            if (!code[index] && index > 0) {
                inputRefs.current[index - 1]?.focus();
            } else {
                updateCode(index, '');
            }
        }

        // Enter: submit si está completo
        if (e.key === 'Enter') {
            handleVerify();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 6);
        const digits = pastedData.split('').filter(char => /^\d$/.test(char));

        digits.forEach((digit, i) => {
            if (i < 6) updateCode(i, digit);
        });

        // Focus último input con valor o el siguiente vacío
        const lastFilledIndex = Math.min(digits.length, 5);
        inputRefs.current[lastFilledIndex]?.focus();
    };

    const handleVerify = async () => {
        const result = await verifyCode();

        if (result.success) {
            console.log('✅ Email verificado exitosamente');
            // Navegar a validación de usuario o dashboard
            navigate('/validation');
        } else {
            console.error('❌ Verificación fallida:', result.message);
            // Focus primer input después de error
            setTimeout(() => {
                inputRefs.current[0]?.focus();
            }, 100);
        }
    };

    const handleResend = async () => {
        const result = await resendCode();

        if (result.success) {
            console.log('✅ Código reenviado');
            // Focus primer input
            setTimeout(() => {
                inputRefs.current[0]?.focus();
            }, 100);
        }
    };

    // Ocultar parte del email
    const maskEmail = (email) => {
        if (!email) return '';
        const [local, domain] = email.split('@');
        const maskedLocal = local.charAt(0) + '•'.repeat(Math.min(local.length - 2, 6)) + local.charAt(local.length - 1);
        return `${maskedLocal}@${domain}`;
    };

    return (
        <AuthLayout pageTitle="Verify-Email">
            <div className="verify-layout">
                {/* LEFT / CONTEXT */}
                <section className="intro card card--hero intro--verify" aria-label="Contexto de verificación de correo electrónico">
                    <h1 className="intro__title">Verifica para activar el acceso</h1>
                    <p className="intro__subtitle">
                        Verificamos la propiedad del correo electrónico antes de habilitar el acceso al espacio de trabajo.
                    </p>

                    <ul className="feature-list" aria-label="Aspectos destacados de verificación">
                        <li className="feature">
              <span className="feature__icon" aria-hidden="true">
                <svg className="icon" viewBox="0 0 24 24" fill="none">
                  <path d="M22 11.1V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M22 4 12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
                            <div>
                                <div className="feature__title">Registro de auditoría</div>
                                <div className="feature__desc">Los eventos de verificación quedan registrados.</div>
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
                                <div className="feature__title">Protección contra bloqueos</div>
                                <div className="feature__desc">Los límites de tasa previenen el abuso.</div>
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
                                <div className="feature__title">Códigos de respaldo</div>
                                <div className="feature__desc">Generados después de la verificación.</div>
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
                            <div className="callout__desc">
                                No compartas códigos. Reporta intentos sospechosos.
                            </div>
                        </div>
                    </div>
                </section>

                {/* RIGHT / VERIFY MODULE */}
                <section className="auth" aria-label="Verificar correo electrónico">
                    <article className="card auth-card">
                        <header className="card__header">
                            <h1 className="card__title card__title--xl">Verifica tu correo electrónico</h1>
                            <p className="card__subtitle">
                                Ingresa el código de 6 dígitos que enviamos a tu correo electrónico.
                            </p>
                        </header>

                        <div className="card__body">
                            {/* Email box */}
                            <div className="callout" aria-label="Correo electrónico a verificar">
                <span className="callout__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none">
                    <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>
                </span>
                                <div>
                                    <div className="callout__title">{maskEmail(email)}</div>
                                </div>
                            </div>

                            {/* OTP Input */}
                            <div className="field">
                                <label className="label" htmlFor="otp-1">
                                    Código de verificación
                                </label>

                                <div className="otp__inputs" role="group" aria-label="Código de verificación de 6 dígitos">
                                    {code.map((digit, index) => (
                                        <input
                                            key={index}
                                            ref={el => inputRefs.current[index] = el}
                                            className="otp__input"
                                            id={`otp-${index + 1}`}
                                            name={`otp-${index + 1}`}
                                            inputMode="numeric"
                                            pattern="[0-9]*"
                                            maxLength="1"
                                            aria-label={`Dígito ${index + 1}`}
                                            value={digit}
                                            onChange={e => handleChange(index, e.target.value)}
                                            onKeyDown={e => handleKeyDown(index, e)}
                                            onPaste={index === 0 ? handlePaste : undefined}
                                            disabled={isLoading || attempts <= 0}
                                            autoComplete="off"
                                        />
                                    ))}
                                </div>

                                <p className="form-help">
                                    Expira en 10 minutos • {attempts} intentos restantes
                                </p>

                                {error && (
                                    <span style={{ display: 'block', marginTop: '8px', fontSize: '12px', color: 'var(--danger)' }}>
                                        {error}
                                    </span>
                                )}
                            </div>

                            {/* Verify Button */}
                            <button
                                className={`btn btn--block ${isLoading ? 'is-loading' : ''}`}
                                type="button"
                                onClick={handleVerify}
                                disabled={isLoading || attempts <= 0 || code.join('').length !== 6}
                            >
                                {!isLoading && 'Verificar y continuar'}
                            </button>

                            {/* Resend Timer */}
                            <p className="muted" style={{ marginTop: '12px' }}>
                                {timeRemaining > 0 ? (
                                    <>
                                        Reenviar código en <strong>{formatTime(timeRemaining)}</strong>
                                    </>
                                ) : canResend ? (
                                    <button
                                        className="link"
                                        type="button"
                                        onClick={handleResend}
                                        disabled={isLoading}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                                    >
                                        <strong>Reenviar código ahora</strong>
                                    </button>
                                ) : null}
                            </p>

                            {/* Help Section */}
                            <div style={{ marginTop: '18px' }}>
                                <div className="h6">¿Tienes problemas?</div>
                                <p className="muted" style={{ marginTop: '6px' }}>
                                    Contacta a tu administrador de cuenta o soporte.
                                </p>
                            </div>
                        </div>

                        {/* Footer */}
                        <footer className="card__footer">
                            <div className="callout audit-callout" aria-label="Registro de auditoría ACTIVADO">
                <span className="callout__icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none">
                    <path d="M7 11V8a5 5 0 0 1 10 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M6 11h12v10H6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>
                </span>
                                <div>
                                    <div className="callout__desc">Los intentos están limitados.</div>
                                </div>
                            </div>
                        </footer>
                    </article>
                </section>
            </div>
        </AuthLayout>
    );
};

export default VerifyEmailPage;