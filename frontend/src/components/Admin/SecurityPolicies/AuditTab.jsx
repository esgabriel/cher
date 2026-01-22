import React from 'react';
import ToggleSwitch from '../../Common/ToggleSwitch';

const AuditTab = () => {
    return (
        <section id="tab-audit" className="pol-section fade-in" aria-label="Auditoría y cumplimiento">
            <h3 className="pol-section__title">Auditoría y cumplimiento</h3>

            <div className="pol-section__grid">
                <div className="pol-block">
                    <div className="pol-block__title">Registro de auditoría</div>

                    <div style={{ opacity: 0.7, pointerEvents: 'none' }}>
                        <ToggleSwitch
                            label="Rastro de auditoría habilitado (fijo en ACTIVO)"
                            helpText="Se registran los inicios de sesión, visualizaciones, búsquedas, exportaciones, cambios de rol y cambios de políticas."
                            checked={true}
                            onChange={() => {}}
                            disabled={true}
                        />
                    </div>

                    <label className="label" htmlFor="auditRetention">Retención de auditoría</label>
                    <select id="auditRetention" className="input input--sm" defaultValue="1 year">
                        <option value="180 days">180 días</option>
                        <option value="1 year">1 año</option>
                        <option value="3 years">3 años</option>
                        <option value="7 years">7 años</option>
                    </select>

                    <ToggleSwitch
                        label="Incluir IP y agente de usuario"
                        checked={true}
                        onChange={() => {}}
                    />
                    <ToggleSwitch
                        label="Hashing a prueba de alteraciones"
                        helpText="Agrega una cadena de hash a los registros de auditoría para verificar la integridad."
                        checked={true}
                        onChange={() => {}}
                    />
                </div>

                <div className="pol-block">
                    <div className="pol-block__title">Exportación de auditoría</div>
                    <ToggleSwitch
                        label="Registrar metadatos de la carga de exportación"
                        helpText="Nombre de la plantilla, cantidad de registros, filtros utilizados (sin datos crudos)."
                        checked={true}
                        onChange={() => {}}
                    />
                    <ToggleSwitch
                        label="Bloquear exportaciones si el servicio de auditoría está degradado"
                        helpText="Evita exportaciones sin rastreo si el registro no está disponible."
                        checked={true}
                        onChange={() => {}}
                    />
                </div>
            </div>
        </section>
    );
};

export default AuditTab;