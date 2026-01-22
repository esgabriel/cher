import React from 'react';

const ExportTable = () => {
    const rows = [
        { 
            id: 'EX-10928', 
            batch: 'BAT-24017', 
            type: 'Paquete PDF', 
            template: 'Carta Institucional v2', 
            records: 126, 
            date: '21 Dic, 2025', 
            status: 'Listo', 
            statusClass: 'status--ready', 
            active: true 
        },
        { 
            id: 'EX-10927', 
            batch: 'BAT-24016', 
            type: 'Paquete PDF', 
            template: 'Carta Institucional v2', 
            records: 64, 
            date: '20 Dic, 2025', 
            status: 'Generando · 42%', 
            statusClass: 'status--gen', 
            active: false 
        },
        { 
            id: 'EX-10843', 
            batch: 'BAT-24015', 
            type: 'Paquete PDF', 
            template: 'Paquete de Cumplimiento', 
            records: '—', 
            date: '19 Dic, 2025', 
            status: 'Fallido', 
            statusClass: 'status--fail', 
            active: false 
        },
        { 
            id: 'EX-10795', 
            batch: 'BAT-24014', 
            type: 'CSV', 
            template: '—', 
            records: 93, 
            date: '18 Dic, 2025', 
            status: 'Expira pronto', 
            statusClass: 'status--soon', 
            active: false 
        },
        { 
            id: 'EX-10721', 
            batch: 'BAT-24013', 
            type: 'Paquete PDF', 
            template: 'Carta Institucional v2', 
            records: 40, 
            date: '18 Dic, 2025', 
            status: 'Expirado', 
            statusClass: 'status--expired', 
            active: false 
        },
    ];

    const isStatus = (row, keyword) => row.status.toLowerCase().includes(keyword.toLowerCase());

    return (
        <div className="card exports-table" aria-label="Historial de exportaciones">
            <div className="card__header exports-table__header">
                <div>
                    <h2 className="card__title">Historial de exportaciones</h2>
                    <div className="exports-table__helper">Mostrando 1–5 de 28</div>
                </div>
            </div>

            <div className="card__body">
                <div className="table-scroll" role="region" aria-label="Tabla de exportaciones">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>ID de Exportación</th>
                                <th>ID de Lote</th>
                                <th>Tipo</th>
                                <th>Plantilla</th>
                                <th>Registros</th>
                                <th>Creado</th>
                                <th>Estado</th>
                                <th className="exports-col-actions">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={index} className={`exports-row ${row.active ? 'exports-row--active' : ''}`}>
                                    <td className="exports-mono">{row.id}</td>
                                    <td className="exports-mono">{row.batch}</td>
                                    <td>{row.type}</td>
                                    <td>{row.template}</td>
                                    <td>{row.records}</td>
                                    <td>{row.date}</td>
                                    <td><span className={`pill pill--muted status ${row.statusClass}`}>{row.status}</span></td>
                                    
                                    <td className="exports-actions-cell">
                                        
                                        {/* View details */}
                                        <button className="chip exports-action" aria-label="Ver detalles">
                                            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
                                                <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
                                            </svg>
                                        </button>

                                        {/* Download & Link */}
                                        {(isStatus(row, 'Listo') || isStatus(row, 'Generando') || isStatus(row, 'Expira')) && (
                                            <>
                                                <button className="chip exports-action" aria-label="Descargar">
                                                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M12 3v10" strokeLinecap="round"/>
                                                        <path d="M8 11l4 4 4-4" strokeLinecap="round" strokeLinejoin="round"/>
                                                        <path d="M4 21h16" strokeLinecap="round"/>
                                                    </svg>
                                                </button>

                                                <button className="chip exports-action" aria-label="Copiar enlace">
                                                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M10 13a5 5 0 0 0 7.07 0l1.41-1.41a5 5 0 0 0 0-7.07 5 5 0 0 0-7.07 0L11 5" strokeLinecap="round"/>
                                                        <path d="M14 11a5 5 0 0 0-7.07 0L5.52 12.4a5 5 0 0 0 0 7.07 5 5 0 0 0 7.07 0L13 19" strokeLinecap="round"/>
                                                    </svg>
                                                </button>
                                            </>
                                        )}

                                        {/* Email */}
                                        {(isStatus(row, 'Listo') || isStatus(row, 'Generando')) && (
                                            <button className="chip exports-action" aria-label="Enviar correo">
                                                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M4 6h16v12H4z" strokeLinejoin="round"/>
                                                    <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                            </button>
                                        )}

                                        {/* Report issue */}
                                        {isStatus(row, 'Fallido') && (
                                            <button className="chip exports-action" aria-label="Reportar problema">
                                                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" strokeLinecap="round" strokeLinejoin="round"/>
                                                    <line x1="12" y1="9" x2="12" y2="13" strokeLinecap="round" strokeLinejoin="round"/>
                                                    <line x1="12" y1="17" x2="12.01" y2="17" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                            </button>
                                        )}

                                        {/* Remove */}
                                        {isStatus(row, 'Expirado') && (
                                            <button className="chip exports-action" aria-label="Eliminar">
                                                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M3 6h18" strokeLinecap="round" strokeLinejoin="round"/>
                                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                            </button>
                                        )}

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="exports-footer">
                    <div className="exports-footer__left">Filas por página: 10</div>
                    <div className="exports-footer__right">
                        <button className="btn btn--secondary exports-btn">‹</button>
                        <button className="btn btn--secondary exports-btn">1</button>
                        <button className="btn btn--secondary exports-btn">2</button>
                        <button className="btn btn--secondary exports-btn">›</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExportTable;