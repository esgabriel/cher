import React from 'react';
import ToggleSwitch from '../../Common/ToggleSwitch';
import TemplatesTable from './TemplatesTable';
import { TEMPLATES } from '../../../data/securityPoliciesData';

const DataHandlingTab = () => {
    return (
        <section id="tab-data" className="pol-section fade-in" aria-label="Manejo de datos y exportaciones">
            <h3 className="pol-section__title">Manejo de datos y exportaciones</h3>

            <div className="pol-section__grid">
                {/* Dataset visibility */}
                <div className="pol-block">
                    <div className="pol-block__title">Visibilidad del conjunto de datos</div>
                    <ToggleSwitch
                        label="Enmascarar campos sensibles por defecto"
                        helpText="Los campos de Email / ID / Banco se muestran parcialmente ocultos a menos que el rol permita vista completa."
                        checked={true}
                        onChange={() => {}}
                    />
                    <ToggleSwitch
                        label="Requerir justificación para desenmascarar"
                        helpText="El usuario debe proporcionar una razón; la acción es auditada."
                        checked={true}
                        onChange={() => {}}
                    />
                </div>

                {/* Export restrictions */}
                <div className="pol-block">
                    <div className="pol-block__title">Restricciones de exportación</div>
                    <ToggleSwitch
                        label="Restringir exportaciones por rol"
                        checked={true}
                        onChange={() => {}}
                    />

                    <div className="label">Formatos de exportación permitidos</div>
                    <div className="checks">
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">PDF (institucional)</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">CSV (limitado)</span>
                        </label>
                    </div>

                    <ToggleSwitch
                        label="Requerir motivo de exportación"
                        helpText="Solicita una razón obligatoria antes de exportar; se registra en el log de auditoría."
                        checked={true}
                        onChange={() => {}}
                    />
                    <ToggleSwitch
                        label="Marca de agua en exportaciones"
                        helpText="Agrega usuario + fecha + nombre del conjunto de datos a los PDF exportados."
                        checked={true}
                        onChange={() => {}}
                    />

                    <label className="label" htmlFor="exportRetention">Retención de exportaciones</label>
                    <select id="exportRetention" className="input input--sm" defaultValue="30 days">
                        <option value="7 days">7 días</option>
                        <option value="30 days">30 días</option>
                        <option value="90 days">90 días</option>
                        <option value="180 days">180 días</option>
                    </select>
                    <div className="form-help">Las exportaciones anteriores a la retención se eliminan; los registros de auditoría permanecen.</div>
                </div>

                {/* Template governance */}
                <div className="pol-block pol-block--full">
                    <div className="pol-block__title">Gobernanza de plantillas</div>

                    <TemplatesTable templates={TEMPLATES} />

                    <div className="pol-actions">
                        <button className="btn btn--secondary btn--fit" type="button">Solicitar aprobación de nueva plantilla</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DataHandlingTab;