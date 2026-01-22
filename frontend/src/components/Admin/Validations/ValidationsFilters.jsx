import React from 'react';

const ValidationsFilters = () => {
    return (
        <section className="card av-filters" aria-label="Barra de filtros">
            <div className="card__header">
                <h2 className="card__title">Filtros</h2>
            </div>

            <div className="card__body">
                <div className="av-filters__grid">
                    
                    <div className="av-field av-field--search">
                        <label className="sr-only" htmlFor="valSearch">Buscar</label>
                        <input id="valSearch" className="input input--sm" type="search" placeholder="Buscar usuario, ID, email, documento..." />
                    </div>

                    <div className="av-field">
                        <label className="label" htmlFor="fStatus">Estado</label>
                        <select id="fStatus" className="input input--sm" defaultValue="Todos">
                            <option>Todos</option>
                            <option>Nuevo</option>
                            <option>En revisión</option>
                            <option>Falta info</option>
                            <option>Aprobado</option>
                            <option>Rechazado</option>
                            <option>Escalado</option>
                        </select>
                    </div>

                    <div className="av-field">
                        <label className="label" htmlFor="fPriority">Prioridad</label>
                        <select id="fPriority" className="input input--sm" defaultValue="Todas">
                            <option>Todas</option>
                            <option>Baja</option>
                            <option>Media</option>
                            <option>Alta</option>
                        </select>
                    </div>

                    <div className="av-field">
                        <label className="label" htmlFor="fAssignee">Asignado a</label>
                        <select id="fAssignee" className="input input--sm" defaultValue="Cualquiera">
                            <option>Cualquiera</option>
                            <option>Mí</option>
                            <option>Sin asignar</option>
                        </select>
                    </div>

                    <div className="av-field">
                        <label className="label" htmlFor="fDoc">Tipo doc.</label>
                        <select id="fDoc" className="input input--sm" defaultValue="Todos">
                            <option>Identificación (ID)</option>
                            <option>Comp. domicilio</option>
                            <option>Selfie</option>
                            <option>Todos</option>
                            <option>Otro</option>
                        </select>
                    </div>

                    <div className="av-field">
                        <label className="label" htmlFor="fDate">Fecha</label>
                        <select id="fDate" className="input input--sm" defaultValue="Últimos 7">
                            <option>Últimos 7 días</option>
                            <option>Últimos 30 días</option>
                            <option>Personalizado</option>
                        </select>
                    </div>

                    <label className="check av-field av-field--toggle">
                        <input className="check__input" type="checkbox" />
                        <span className="check__text">Solo riesgo SLA</span>
                    </label>

                    <div className="av-field av-field--clear">
                        <button className="btn btn--secondary btn--fit" type="button">Limpiar filtros</button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ValidationsFilters;