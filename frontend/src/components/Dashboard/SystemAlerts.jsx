import React from 'react';
import DashboardCard from './DashboardCard';

const SystemAlerts = () => {
    return (
        <DashboardCard title="Alertas del sistema" extraClass="dash-sideCard">
            <div className="dash-list">
                
                <div className="dash-listRow">
                    <div className="dash-listTitle">Política de limitación de exportaciones</div>
                    <span className="pill pill--ok">ACTIVA</span>
                </div>

                <div className="dash-listRow">
                    <div className="dash-listTitle">Intentos fallidos de inicio de sesión</div>
                    <span className="pill pill--warn">2 DETECTADOS</span>
                </div>

                <div className="dash-listRow">
                    <div className="dash-listTitle">Nuevos envíos de validación</div>
                    <span className="pill pill--info">6 PENDIENTES</span>
                </div>

            </div>
        </DashboardCard>
    );
};

export default SystemAlerts;