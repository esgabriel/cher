import React from 'react';
import ToggleSwitch from '../../Common/ToggleSwitch';

const ValidationTab = () => {
    return (
        <section id="tab-validation" className="pol-section fade-in" aria-label="Flujo de validación">
            <h3 className="pol-section__title">Flujo de validación</h3>

            <div className="pol-section__grid">
                {/* Identity validation */}
                <div className="pol-block">
                    <div className="pol-block__title">Validación de identidad / documentos</div>

                    <ToggleSwitch
                        label="Requerir validación antes de acceder a datos"
                        helpText="Los usuarios no validados no pueden ver conjuntos de datos ni ejecutar extracciones."
                        checked={true}
                        onChange={() => {}}
                    />

                    <label className="label" htmlFor="slaTarget">Objetivo SLA de validación</label>
                    <select id="slaTarget" className="input input--sm" defaultValue="4 hours">
                        <option value="1 hour">1 hora</option>
                        <option value="4 hours">4 horas</option>
                        <option value="24 hours">24 horas</option>
                        <option value="72 hours">72 horas</option>
                    </select>

                    <ToggleSwitch
                        label="Permitir reenvío tras rechazo"
                        helpText="Los usuarios pueden subir documentos corregidos después de un rechazo."
                        checked={true}
                        onChange={() => {}}
                    />

                    <label className="label" htmlFor="maxResub">Máximo de reenvíos</label>
                    <input id="maxResub" className="input input--sm" type="number" defaultValue="2" min="0" />
                </div>

                {/* Required documents */}
                <div className="pol-block">
                    <div className="pol-block__title">Documentos requeridos</div>

                    <div className="checks" aria-label="Lista de verificación de documentos">
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">Identificación oficial (frente)</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">Identificación oficial (reverso)</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">Comprobante de domicilio</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" />
                            <span className="check__text">Verificación por selfie (opcional)</span>
                        </label>
                    </div>
                    <div className="form-help">Todos los documentos subidos están encriptados en reposo y su acceso es auditado.</div>
                </div>

                {/* Review rules */}
                <div className="pol-block pol-block--full">
                    <div className="pol-block__title">Reglas de revisión</div>

                    <ToggleSwitch
                        label="Revisión de dos personas para cuentas de alto riesgo"
                        helpText="Requiere que 2 administradores aprueben cuentas marcadas por el sistema."
                        checked={false}
                        onChange={() => {}}
                    />
                    <ToggleSwitch
                        label="Marcar discrepancias automáticamente"
                        helpText="Marca discrepancias entre nombre/ID y requiere revisión manual."
                        checked={true}
                        onChange={() => {}}
                    />
                </div>
            </div>
        </section>
    );
};

export default ValidationTab;