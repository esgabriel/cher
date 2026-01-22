import React from 'react';
import { Link } from 'react-router-dom';

import TablePagination from '../../Common/TablePagination';

const ValidationQueue = () => {
    return (
        <section className="card" aria-label="Cola de validación">
            <div className="card__header">
                <h2 className="card__title">Cola de validación</h2>
                <div className="adminov-subtle">Priorizado por SLA y nivel de riesgo.</div>

                <div className="adminov-filters" aria-label="Filtros de cola">
                    <div>
                        <label className="sr-only" htmlFor="qStatus">Estado</label>
                        <select id="qStatus" className="input input--sm" defaultValue="Todos los estados">
                            <option>Todos los estados</option>
                            <option>Pendiente</option>
                            <option>Marcado</option>
                            <option>Aprobado</option>
                            <option>Rechazado</option>
                        </select>
                    </div>

                    <div>
                        <label className="sr-only" htmlFor="qRisk">Riesgo</label>
                        <select id="qRisk" className="input input--sm" defaultValue="Todos los riesgos">
                            <option>Todos los riesgos</option>
                            <option>Alto</option>
                            <option>Medio</option>
                            <option>Bajo</option>
                        </select>
                    </div>

                    <div className="adminov-filters__search">
                        <label className="sr-only" htmlFor="qSearch">Buscar</label>
                        <input id="qSearch" className="input input--sm" type="search" placeholder="Buscar caso, usuario, email..." />
                    </div>
                </div>
            </div>

            <div className="card__body">
                <div className="table-scroll" role="region" aria-label="Tabla de cola de validación">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>ID CASO</th>
                                <th>USUARIO</th>
                                <th>ENVIADO</th>
                                <th>SLA</th>
                                <th>RIESGO</th>
                                <th>ESTADO</th>
                                <th>ACCIÓN</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><code>VAL-10421</code></td>
                                <td>m.hernandez@corp.com</td>
                                <td>Hace 2h</td>
                                <td>4h</td>
                                <td><span className="pill pill--error">Alto</span></td>
                                <td><span className="pill pill--warn">Pendiente</span></td>
                                <td><Link className="btn btn--secondary btn--fit" to="/admin/validations">Revisar</Link></td>
                            </tr>
                            <tr>
                                <td><code>VAL-10408</code></td>
                                <td>a.lee@corp.com</td>
                                <td>Ayer</td>
                                <td>24h</td>
                                <td><span className="pill pill--info">Medio</span></td>
                                <td><span className="pill pill--info">Marcado</span></td>
                                <td><Link className="btn btn--secondary btn--fit" to="/admin/validations">Revisar</Link></td>
                            </tr>
                            <tr>
                                <td><code>VAL-10377</code></td>
                                <td>c.khan@corp.com</td>
                                <td>Hace 2d</td>
                                <td>72h</td>
                                <td><span className="pill pill--neutral">Bajo</span></td>
                                <td><span className="pill pill--warn">Pendiente</span></td>
                                <td><Link className="btn btn--secondary btn--fit" to="/admin/validations">Revisar</Link></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <TablePagination 
                    infoText="Mostrando 1–10 de 24"
                    onPrev={() => console.log('Anterior clicado')}
                    onNext={() => console.log('Siguiente clicado')}
                />
            </div>
        </section>
    );
};

export default ValidationQueue;