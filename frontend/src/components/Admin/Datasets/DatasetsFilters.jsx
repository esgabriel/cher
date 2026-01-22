import React from 'react';

const DatasetsFilters = ({ filters, onChange }) => {
    const handleChange = (field, value) => {
        onChange({ [field]: value });
    };

    return (
        <section className="datasets-filters" aria-label="Filtros">
            <div className="datasets-filter">
                <div className="label">Buscar</div>
                <input
                    className="input input--sm"
                    type="search"
                    placeholder="Buscar conjuntos de datos, propietarios, etiquetas…"
                    value={filters.search}
                    onChange={(e) => handleChange('search', e.target.value)}
                />
            </div>

            <div className="datasets-filter">
                <label className="label" htmlFor="dsStatus">Estado</label>
                <select
                    id="dsStatus"
                    className="input input--sm"
                    value={filters.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                >
                    <option value="All">Todos</option>
                    <option value="Active">Activo</option>
                    <option value="Review">Revisión</option>
                    <option value="Locked">Bloqueado</option>
                    <option value="Archived">Archivado</option>
                </select>
            </div>

            <div className="datasets-filter">
                <label className="label" htmlFor="dsPii">Nivel de PII</label>
                <select
                    id="dsPii"
                    className="input input--sm"
                    value={filters.pii}
                    onChange={(e) => handleChange('pii', e.target.value)}
                >
                    <option value="All">Todos</option>
                    <option value="None">Ninguno</option>
                    <option value="Low">Bajo</option>
                    <option value="High">Alto</option>
                    <option value="PII">PII</option>
                </select>
            </div>

            <div className="datasets-filter">
                <label className="label" htmlFor="dsOwner">Propietario</label>
                <select
                    id="dsOwner"
                    className="input input--sm"
                    value={filters.owner}
                    onChange={(e) => handleChange('owner', e.target.value)}
                >
                    <option value="All owners">Todos los propietarios</option>
                    <option value="Admin">Admin</option>
                    <option value="Analyst">Analista</option>
                    <option value="Support">Soporte</option>
                    <option value="SecOps">SecOps</option>
                </select>
            </div>
        </section>
    );
};

export default DatasetsFilters;