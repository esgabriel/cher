import React from 'react';
import DashboardCard from '../Dashboard/DashboardCard';
import Callout from '../Common/Callout';

const CaseDetails = ({ details, permissions }) => {
    return (
        <DashboardCard title="Detalles del caso">
            <dl className="meta-grid">
                <div className="meta-item"><dt>ID de validación</dt><dd>KYC-000218</dd></div>
                <div className="meta-item"><dt>Canal</dt><dd>Correo verificado</dd></div>
                <div className="meta-item"><dt>Última actualización</dt><dd>Hoy 14:32</dd></div>
                <div className="meta-item"><dt>Origen</dt><dd>MX • IP enmascarada</dd></div>
            </dl>

            <Callout 
                title="Permisos" 
                description="Se activan una vez aprobada la validación." 
                extraClass="mt-4"
                style={{marginTop: '14px'}}
            />

            <div className="v-perms" style={{marginTop:'14px'}}>
                <button className={`chip ${permissions?.import ? 'chip--ok' : 'chip--off'}`}>Importar</button>
                <button className={`chip ${permissions?.search ? 'chip--ok' : 'chip--off'}`}>Buscar</button>
                <button className={`chip ${permissions?.export ? 'chip--ok' : 'chip--off'}`}>Exportar</button>
            </div>
        </DashboardCard>
    );
};

export default CaseDetails;