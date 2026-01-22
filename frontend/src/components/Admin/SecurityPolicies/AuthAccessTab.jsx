import React from 'react';
import ToggleSwitch from '../../Common/ToggleSwitch';
import IpRangesTable from './IpRangesTable';
import { IP_RANGES } from '../../../data/securityPoliciesData';

const AuthAccessTab = () => {
    return (
        <section id="tab-auth" className="pol-section fade-in" aria-label="Autenticación y acceso">
            <h3 className="pol-section__title">Autenticación y acceso</h3>

            <div className="pol-section__grid">
                {/* Multi-factor */}
                <div className="pol-block">
                    <div className="pol-block__title">Autenticación multifactor</div>

                    <ToggleSwitch
                        label="Requerir MFA (OTP por correo)"
                        helpText="Al habilitarse, los usuarios deben verificarse vía código por correo en cada inicio de sesión."
                        checked={true}
                        onChange={() => {}}
                    />
                    <ToggleSwitch
                        label="Recordar dispositivo (controlado por admin)"
                        helpText="Permite confiar en el dispositivo hasta por X días si el rol lo permite."
                        checked={true}
                        onChange={() => {}}
                    />

                    <label className="label" htmlFor="trustedDeviceDuration">Duración del dispositivo de confianza</label>
                    <select id="trustedDeviceDuration" className="input input--sm" defaultValue="7 days">
                        <option value="1 day">1 día</option>
                        <option value="7 days">7 días</option>
                        <option value="14 days">14 días</option>
                        <option value="30 days">30 días</option>
                    </select>

                    <ToggleSwitch
                        label="Bloquear acceso de nuevo dispositivo sin verificación"
                        helpText="Fuerza OTP si la huella digital del dispositivo cambia."
                        checked={true}
                        onChange={() => {}}
                    />
                </div>

                {/* Password policy */}
                <div className="pol-block">
                    <div className="pol-block__title">Política de contraseñas</div>

                    <label className="label" htmlFor="minLength">Longitud mínima</label>
                    <input id="minLength" className="input input--sm" type="number" defaultValue="12" min="8" />

                    <div className="checks">
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">Requerir mayúscula</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">Requerir minúscula</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">Requerir número</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">Requerir carácter especial</span>
                        </label>
                    </div>

                    <label className="label" htmlFor="pwdExp">Vencimiento de contraseña</label>
                    <select id="pwdExp" className="input input--sm" defaultValue="Never">
                        <option value="Never">Nunca</option>
                        <option value="90 days">90 días</option>
                        <option value="180 days">180 días</option>
                        <option value="365 days">365 días</option>
                    </select>

                    <ToggleSwitch
                        label="Prevenir reutilización de contraseñas"
                        checked={true}
                        onChange={() => {}}
                    />

                    <label className="label" htmlFor="reuseWindow">Ventana de reutilización (últimas N contraseñas)</label>
                    <input id="reuseWindow" className="input input--sm" type="number" defaultValue="5" min="1" />
                </div>

                {/* Account lockout */}
                <div className="pol-block">
                    <div className="pol-block__title">Bloqueo de cuenta</div>

                    <label className="label" htmlFor="failedAttempts">Intentos fallidos permitidos</label>
                    <input id="failedAttempts" className="input input--sm" type="number" defaultValue="5" min="1" />

                    <label className="label" htmlFor="lockoutDur">Duración del bloqueo</label>
                    <select id="lockoutDur" className="input input--sm" defaultValue="15 min">
                        <option value="5 min">5 min</option>
                        <option value="10 min">10 min</option>
                        <option value="15 min">15 min</option>
                        <option value="30 min">30 min</option>
                    </select>

                    <ToggleSwitch
                        label="Escalar a revisión de admin tras bloqueo"
                        helpText="Crea un ítem de validación para intentos de inicio de sesión sospechosos."
                        checked={true}
                        onChange={() => {}}
                    />
                </div>

                {/* IP & geo restrictions */}
                <div className="pol-block">
                    <div className="pol-block__title">Restricciones de IP y geográficas</div>

                    <ToggleSwitch
                        label="Modo lista permitida"
                        helpText="Solo permitir inicio de sesión desde rangos de IP aprobados."
                        checked={false}
                        onChange={() => {}}
                    />

                    <div className="form-help">Rangos de IP aprobados</div>

                    <IpRangesTable ipRanges={IP_RANGES} />

                    <div className="pol-actions">
                        <button className="btn btn--secondary btn--fit" type="button">Agregar rango de IP</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AuthAccessTab;