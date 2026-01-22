import React from 'react';
import Callout from '../Common/Callout';

const ExportDetails = () => {
    const lockIcon = (
        <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 11V8a5 5 0 0 1 10 0v3" strokeLinecap="round"/>
            <path d="M6 11h12v10H6z" strokeLinejoin="round"/>
        </svg>
    );

    return (
        <aside className="card exports-details" aria-label="Detalles de exportación">
            <div className="card__header exports-details__header">
                <div>
                    <h2 className="card__title">Exportación EX-10928</h2>
                    <div className="exports-details__meta">Del Lote BAT-24017 · Creado 21 Dic · Propietario: Usuario 01</div>
                </div>
                <span className="pill pill--muted status status--ready">Listo</span>
            </div>

            <div className="card__body">
                {/* Summary Section */}
                <div className="exports-section" style={{marginTop:0, borderTop:0, paddingTop:0}}>
                    <div className="exports-section__title">Resumen</div>
                    <div className="kv-list">
                        <div className="kv"><div className="kv__label">Tipo</div><div className="kv__value">Paquete PDF</div></div>
                        <div className="kv"><div className="kv__label">Plantilla</div><div className="kv__value">Carta Institucional v2</div></div>
                        <div className="kv"><div className="kv__label">Registros</div><div className="kv__value">126 exportados · 2 omitidos</div></div>
                        <div className="kv"><div className="kv__label">Tamaño de archivo</div><div className="kv__value">8.4 MB</div></div>
                        <div className="kv"><div className="kv__label">Retención</div><div className="kv__value">Expira en 6 días</div></div>
                    </div>
                </div>

                {/* Security Section */}
                <div className="exports-section">
                    <div className="exports-section__title">Seguridad</div>
                    <div className="kv-list">
                        <div className="kv">
                            <div className="kv__label">Acceso</div>
                            <div className="kv__value">Restringido a tu rol</div>
                        </div>
                        <div className="kv">
                            <div className="kv__label">Marca de agua</div>
                            <div className="kv__value">Habilitada</div>
                        </div>
                        <div className="kv">
                            <div className="kv__label">Redacción</div>
                            <div className="kv__value">Habilitada (basada en reglas)</div>
                        </div>
                    </div>
                </div>

                {/* Actions Section */}
                <div className="exports-section">
                    <div className="exports-section__title">Acciones</div>
                    <div className="exports-detail-actions">
                        <button className="btn exports-btn exports-primary">Descargar</button>
                        <button className="btn btn--secondary exports-btn">Copiar enlace seguro</button>
                        <button className="btn btn--secondary exports-btn">Reportar un problema</button>
                    </div>
                </div>

                {/* Send by Email Section */}
                <div className="exports-section">
                    <div className="exports-section__title">Enviar por correo</div>
                    <label className="exports-label" htmlFor="exportEmail">Correo del destinatario</label>
                    <input id="exportEmail" className="input input--sm" type="email" placeholder="nombre@empresa.com" />
                    
                    <div className="exports-help">Solo los dominios permitidos pueden recibir exportaciones seguras.</div>
                    
                    <label className="check exports-check">
                        <input className="check__input" type="checkbox" />
                        <span className="check__text">Requerir OTP del destinatario</span>
                    </label>

                    <button className="btn exports-btn exports-send">Enviar</button>
                    <div className="exports-help exports-help--note">Se registrará un evento de auditoría.</div>
                </div>

                {/* Callout de Audit Trail */}
                <div style={{marginTop: '14px'}}>
                    <Callout 
                        extraClass="exports-audit"
                        icon={lockIcon}
                        title="Registro de auditoría (reciente)"
                        description={
                            <>
                                <ul className="exports-audit__list">
                                    <li>Exportación creada</li>
                                    <li>Descarga solicitada</li>
                                    <li>Correo enviado</li>
                                </ul>
                                <a href="#" className="exports-link">Ver auditoría completa →</a>
                            </>
                        }
                    />
                </div>

            </div>
        </aside>
    );
};

export default ExportDetails;