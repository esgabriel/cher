import React from 'react';
import ToggleSwitch from '../../Common/ToggleSwitch';
import TrustedDevicesTable from './TrustedDevicesTable';
import { TRUSTED_DEVICES } from '../../../data/securityPoliciesData';

const SessionTab = () => {
    return (
        <section id="tab-session" className="pol-section fade-in" aria-label="Seguridad de sesión y dispositivos">
            <h3 className="pol-section__title">Seguridad de sesión y dispositivos</h3>

            <div className="pol-section__grid">
                {/* Session settings */}
                <div className="pol-block">
                    <div className="pol-block__title">Configuración de sesión</div>

                    <label className="label" htmlFor="idleTimeout">Tiempo de inactividad</label>
                    <select id="idleTimeout" className="input input--sm" defaultValue="15 min">
                        <option value="10 min">10 min</option>
                        <option value="15 min">15 min</option>
                        <option value="30 min">30 min</option>
                        <option value="60 min">60 min</option>
                    </select>

                    <label className="label" htmlFor="maxSession">Duración máxima de sesión</label>
                    <select id="maxSession" className="input input--sm" defaultValue="8 hours">
                        <option value="4 hours">4 horas</option>
                        <option value="8 hours">8 horas</option>
                        <option value="12 hours">12 horas</option>
                        <option value="24 hours">24 horas</option>
                    </select>

                    <ToggleSwitch
                        label="Reautenticación para acciones sensibles"
                        helpText="Requiere OTP para exportaciones, cambios de rol y acciones de desenmascarado."
                        checked={true}
                        onChange={() => {}}
                    />
                </div>

                {/* Device trust */}
                <div className="pol-block">
                    <div className="pol-block__title">Confianza en dispositivos</div>

                    <ToggleSwitch
                        label="Permitir dispositivos de confianza"
                        checked={true}
                        onChange={() => {}}
                    />

                    <div className="form-help">Dispositivos de confianza</div>

                    <TrustedDevicesTable devices={TRUSTED_DEVICES} />

                    <div className="pol-actions pol-actions--danger">
                        <button className="btn btn--danger btn--fit" type="button">Revocar todos los dispositivos de confianza</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SessionTab;