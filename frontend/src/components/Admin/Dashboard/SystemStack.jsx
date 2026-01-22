import React from 'react';
import { Link } from 'react-router-dom';
import MetaGrid from '../../Common/MetaGrid';
import AuditList from '../../Common/AuditList';

const SystemStack = () => {
    
    // System Health
    const healthData = [
        { label: 'Servicios de autenticación', value: <span className="pill pill--ok">Operativo</span> },
        { label: 'Importaciones', value: <span className="pill pill--ok">Operativo</span> },
        { label: 'Exportaciones', value: <span className="pill pill--warn">Degradado</span> },
        { label: 'Registro de auditoría', value: <span className="pill pill--ok">Operativo</span> },
    ];

    // Security Posture
    const securityData = [
        { label: 'Adopción MFA', value: '92%' },
        { label: 'Inicios fallidos (24h)', value: '31' },
        { label: 'Cambios de rol (7d)', value: '6' },
        { label: 'Denegaciones (7d)', value: '12' },
    ];

    // Recent Alerts
    const alertsData = [
        { 
            iconClass: 'alert__warn', 
            title: <><span className="pill pill--error">Alta</span> Límite de exportación activado</>, 
            meta: 'Hace 12 min' 
        },
        { 
            iconClass: 'alert__dot', 
            title: <><span className="pill pill--warn">Media</span> Patrón de inicio inusual</>, 
            meta: 'Hace 2h' 
        },
        { 
            iconClass: 'alert__dot', 
            title: <><span className="pill pill--neutral">Baja</span> Advertencia retención de datos</>, 
            meta: 'Ayer' 
        }
    ];

    return (
        <div className="adminov-stack" aria-label="Paneles de sistema y seguridad">
            
            <section className="card" aria-label="Estado del sistema">
                <div className="card__header">
                    <h2 className="card__title">Estado del sistema</h2>
                    <div className="adminov-subtle">Estado de solo lectura.</div>
                </div>
                <div className="card__body">
                    <MetaGrid items={healthData} />
                    <div className="adminov-actionsRow">
                        <a className="link link--strong" href="#">Ver detalles del estado →</a>
                    </div>
                </div>
            </section>

            <section className="card" aria-label="Postura de seguridad">
                <div className="card__header">
                    <h2 className="card__title">Postura de seguridad</h2>
                </div>
                <div className="card__body">
                    <MetaGrid items={securityData} />
                    <div className="adminov-actionsRow">
                        <Link className="btn btn--secondary btn--fit" to="/admin/security-policies">Ver políticas</Link>
                        <Link className="btn btn--secondary btn--fit" to="/admin/audit-log">Ver log auditoría</Link>
                    </div>
                </div>
            </section>

            <section className="card" aria-label="Alertas recientes">
                <div className="card__header">
                    <h2 className="card__title">Alertas recientes</h2>
                </div>
                <div className="card__body">
                    <AuditList items={alertsData} />
                    <div className="adminov-actionsRow">
                        <Link className="link link--strong" to="/admin/system-alerts">Abrir Alertas del sistema →</Link>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default SystemStack;