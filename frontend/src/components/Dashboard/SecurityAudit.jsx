import React from 'react';
import DashboardCard from './DashboardCard';

const SecurityAudit = () => {
    const data = [
        { label: 'Último acceso', value: 'Hoy 09:12' },
        { label: 'MFA', value: 'Habilitado' },
        { label: 'Registro de auditoría', value: 'Activo' },
        { label: 'Sesión', value: 'Dispositivo confiable' },
        { label: 'Rol', value: 'Usuario' },
    ];

    return (
        <DashboardCard title="Seguridad y auditoría" extraClass="dash-sideCard">
            
            <dl className="dash-miniMeta">
                {data.map((item, index) => (
                    <div key={index} className="dash-miniRow">
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                    </div>
                ))}
            </dl>

            {/* <button className="btn btn--secondary btn--block dash-sideBtn" type="button">
                Ver registro de auditoría
            </button>
            */}

        </DashboardCard>
    );
};

export default SecurityAudit;