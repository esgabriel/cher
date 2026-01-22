import React from 'react';

const ExportFilters = () => {
    return (
        <section className="card exports-filters" aria-label="Filtros de exportación">
            <div className="card__body exports-filters__body">
                <div className="exports-filters__row">

                    {/* Search Input */}
                    <div className="exports-field exports-field--search">
                        <label className="exports-label" htmlFor="exportSearch">Buscar exportaciones</label>
                        <input id="exportSearch" className="input input--sm" type="search" placeholder="Buscar..." />
                    </div>

                    {/* Type Dropdown */}
                    <div className="exports-field">
                        <label className="exports-label" htmlFor="exportType">Tipo</label>
                        <select id="exportType" className="input input--sm" defaultValue="Todos">
                            <option>Todos</option>
                            <option>Paquete PDF</option>
                            <option>PDF único</option>
                            <option>CSV</option>
                        </select>
                    </div>

                    {/* Status Dropdown */}
                    <div className="exports-field">
                        <label className="exports-label" htmlFor="exportStatus">Estado</label>
                        <select id="exportStatus" className="input input--sm" defaultValue="Todos">
                            <option>Todos</option>
                            <option>Listo</option>
                            <option>Generando</option>
                            <option>Fallido</option>
                        </select>
                    </div>

                    {/* Date Range Inputs */}
                    <div className="exports-field exports-field--dates">
                        <div className="exports-dates">
                            <div>
                                <label className="exports-label" htmlFor="exportFrom">Desde</label>
                                <input id="exportFrom" className="input input--sm" type="date" />
                            </div>
                            <div>
                                <label className="exports-label" htmlFor="exportTo">Hasta</label>
                                <input id="exportTo" className="input input--sm" type="date" />
                            </div>
                        </div>
                    </div>

                    {/* Source File Dropdown */}
                    <div className="exports-field">
                        <label className="exports-label" htmlFor="exportSource">Archivo origen</label>
                        <select id="exportSource" className="input input--sm" defaultValue="Todos">
                            <option>Todos</option>
                            <option>clientes_q4.xlsx</option>
                            <option>Propiedades_2026_Q1.xlsx</option>
                            <option>socios_exportacion.xlsx</option>
                        </select>
                    </div>

                    <div className="exports-field exports-field--clear">
                        <label className="exports-label exports-label--ghost" aria-hidden="true">Limpiar</label>
                        <button className="btn btn--secondary exports-btn exports-clear" type="button">Limpiar filtros</button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ExportFilters;