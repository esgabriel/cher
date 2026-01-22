import React from 'react';
import Pill from '../Common/Pill';

const DashboardHeader = () => {
    return (
        <div className="dash-head">
            <div className="dash-head__left">
                <h1 className="dash-title">Inicio</h1>
                <p className="dash-subtitle">Resumen de tu espacio de trabajo</p>
            </div>

            <div className="dash-head__right" aria-label="Estado de acceso">
                <Pill type="ok" className="dash-verified" label="VERIFICADO" />
            </div>
        </div>
    );
};

export default DashboardHeader;