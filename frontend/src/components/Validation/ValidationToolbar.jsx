import React from 'react';
import { MOCK_STATES } from '../../data/validationMock';

const STATE_LABELS = {
    pending_start: "Pendiente de inicio",
    uploading: "Subiendo",
    processing: "Procesando",
    in_review: "En revisión",
    action_required: "Acción requerida",
    rejected: "Rechazado",
    approved: "Aprobado"
};

const ValidationToolbar = ({ currentState, onStateChange }) => {
    return (
        <section className="card v-toolbar">
            <div className="v-toolbar__inner">
                <div className="viewer-field">
                    <label className="label">Simular estado (demo)</label>
                    <select 
                        className="input" 
                        value={currentState}
                        onChange={(e) => onStateChange(e.target.value)}
                    >
                        {Object.keys(MOCK_STATES).map(key => (
                            <option key={key} value={key}>
                                {STATE_LABELS[key] || key}
                            </option>
                        ))}
                    </select>
                    <div className="form-help">No subas documentos reales en demos.</div>
                </div>
                <div className="v-toolbar__right">
                    <span className="pill pill--muted">Tipos: PDF/JPG</span>
                    <span className="pill pill--muted">Máx: 10 MB</span>
                </div>
            </div>
        </section>
    );
};

export default ValidationToolbar;