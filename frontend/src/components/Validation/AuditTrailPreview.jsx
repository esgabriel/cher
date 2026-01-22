import React from 'react';
import DashboardCard from '../Dashboard/DashboardCard';

const AuditTrailPreview = () => {
    return (
        <DashboardCard title="Registro de auditoría (vista previa)">
            <ul className="audit-list">
                <li className="audit-item">
                    <div aria-hidden="true">
                        <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M7 11V8a5 5 0 0 1 10 0v3" strokeLinecap="round"/>
                            <path d="M6 11h12v10H6z" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <div>
                        <div className="audit-item__title">Carga • Exitoso</div>
                        <div className="audit-item__meta">Hoy 09:12 • Usuario</div>
                    </div>
                </li>
            </ul>
            <div style={{marginTop:'12px'}}>
                <button className="btn btn--secondary">Ver registro de auditoría completo</button>
            </div>
        </DashboardCard>
    );
};

export default AuditTrailPreview;