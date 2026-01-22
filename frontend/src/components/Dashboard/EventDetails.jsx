import React from 'react';
import DashboardCard from './DashboardCard';

const SecurityAudit = () => {
    const data = [
        { label: 'Marca de tiempo', value: '21 dic 2025 • 10:04:11' },
        { label: 'Resultado', value: 'Éxito' },
        { label: 'Recurso', value: 'Lotes / #1029' },
        { label: 'Categoría', value: 'Exportación' },
        { label: 'IP (enmascarada)', value: '189.203.***.12' },
        { label: 'Ubicación', value: 'Ciudad de México, MX (aprox.)' },
        { label: 'Dispositivo', value: 'Chrome • Windows' },
        { label: 'ID de rastreo', value: 'trc_9f3a...2bd1' }
    ];

    return (
        <DashboardCard title="Detalles del evento" extraClass="dash-sideCard">
            {/* Cabecera interna del contenido */}
            <div className="myact-details__sub" style={{ marginBottom: '1rem' }}>
                Seleccionada: <strong>Exportar CSV</strong> • Lote <code>#1029</code>
            </div>

            {/* Contenedor principal de los campos */}
            <div className="myact-details">
                {data.map((item, index) => (
                    <div key={index} className="myact-field">
                        <div className="label">{item.label}</div>
                        <div className="input input--sm input--readonly" style={{display: 'flex', alignItems: 'center'}}>
                            {item.value}
                        </div>
                    </div>
                ))}
            </div>

            {/* Nota opcional o botón si decides activarlo después */}
            <div className="myact-note" style={{ marginTop: '1rem' }}>
                Parámetros de seguridad verificados por el sistema.
            </div>
        </DashboardCard>
    );
};

export default SecurityAudit;