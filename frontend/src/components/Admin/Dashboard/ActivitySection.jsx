import React from 'react';
import { Link } from 'react-router-dom';

const ActivitySection = () => {
    return (
        <section className="adminov-grid2" aria-label="Actividad y reportes">
            
            {/* Recent Audit Events */}
            <section className="card" aria-label="Eventos de auditoría recientes">
                <div className="card__header">
                    <h2 className="card__title">Eventos de auditoría recientes</h2>
                    <div className="adminov-subtle">Acciones recientes del sistema (enmascaradas si es necesario).</div>
                </div>

                <div className="card__body">
                    <div className="table-scroll" role="region" aria-label="Tabla de eventos">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>HORA</th><th>ACTOR</th><th>ACCIÓN</th><th>RECURSO</th><th>RESULTADO</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>10:42</td><td>admin@corp.com</td><td>ACTUALIZAR_ROL</td><td>Usuario: m.hernandez</td><td><span className="pill pill--ok">Éxito</span></td>
                                </tr>
                                <tr>
                                    <td>10:31</td><td>system</td><td>EXPORTACIÓN_LISTA</td><td>Lote: B-2201</td><td><span className="pill pill--ok">Éxito</span></td>
                                </tr>
                                <tr>
                                    <td>10:15</td><td>j.smith@corp.com</td><td>SOLICITUD_EXPORT</td><td>Dataset: Finanzas-Q4</td><td><span className="pill pill--error">Denegado</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="adminov-actionsRow">
                        <Link className="link link--strong" to="/admin/audit-log">Abrir Log de Auditoría →</Link>
                    </div>
                </div>
            </section>

            {/* Reports Snapshot */}
            <section className="card" aria-label="Resumen de reportes">
                <div className="card__header">
                    <h2 className="card__title">Resumen de reportes</h2>
                </div>

                <div className="card__body">
                    <div className="adminov-actionsRow" aria-label="Acciones de reporte">
                        <button className="btn btn--fit" type="button">Generar reporte</button>
                        <button className="btn btn--secondary btn--fit" type="button">Programar reporte</button>
                    </div>

                    <div className="adminov-subtle" style={{marginTop: '12px'}}>Reportes recientes</div>

                    <div className="doc-list" aria-label="Lista de reportes recientes">
                        {/* Reporte 1 */}
                        <div className="doc">
                            <div className="doc__left">
                                <span className="doc__icon" aria-hidden="true">
                                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 3h10l4 4v14H7z" strokeLinejoin="round"/><path d="M17 3v4h4" strokeLinejoin="round"/></svg>
                                </span>
                                <div style={{minWidth:0}}>
                                    <div className="doc__title">Volumen de validación — Últimos 7 días</div>
                                    <div className="doc__meta">Listo</div>
                                </div>
                            </div>
                            <div className="doc__right"><span className="pill pill--ok">Listo</span></div>
                        </div>

                        {/* Reporte 2 */}
                        <div className="doc">
                            <div className="doc__left">
                                <span className="doc__icon" aria-hidden="true">
                                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v10m0 0 4-4m-4 4-4-4" strokeLinecap="round" strokeLinejoin="round"/><path d="M4 17v3h16v-3" strokeLinecap="round"/></svg>
                                </span>
                                <div style={{minWidth:0}}>
                                    <div className="doc__title">Actividad de exportación — Datos financieros</div>
                                    <div className="doc__meta">Listo</div>
                                </div>
                            </div>
                            <div className="doc__right"><span className="pill pill--ok">Listo</span></div>
                        </div>

                        {/* Reporte 3 */}
                        <div className="doc">
                            <div className="doc__left">
                                <span className="doc__icon" aria-hidden="true">
                                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h4l2-6 4 12 2-6h6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                </span>
                                <div style={{minWidth:0}}>
                                    <div className="doc__title">Anomalías de acceso — Acciones admin</div>
                                    <div className="doc__meta">Ejecutando</div>
                                </div>
                            </div>
                            <div className="doc__right"><span className="pill pill--info">Ejecutando</span></div>
                        </div>
                    </div>
                </div>
            </section>
        </section>
    );
};

export default ActivitySection;