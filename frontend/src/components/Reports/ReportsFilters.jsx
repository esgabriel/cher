import { useState } from 'react';

const ReportsFilters = ({ onFiltersChange }) => {
  const [filters, setFilters] = useState({
    dateRange: 'last7days',
    dataset: 'all',
    actor: 'all',
    outcome: 'all'
  });

  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  return (
    <section className="card reports-filters" aria-label="Filters">
      <div className="card__body reports-filters__body">
        <div className="reports-filters__grid">
          <div className="reports-filter">
            <label className="label" htmlFor="fDate">Rango de fechas</label>
            <select 
              id="fDate" 
              className="input input--sm"
              value={filters.dateRange}
              onChange={(e) => handleChange('dateRange', e.target.value)}
            >
              <option value="today">Hoy</option>
              <option value="last7days">Últimos 7 dias</option>
              <option value="last30days">Últimos 30 dias</option>
              <option value="custom">Custom…</option>
            </select>
          </div>

          <div className="reports-filter">
            <label className="label" htmlFor="fDataset">Conjunto de datos</label>
            <select 
              id="fDataset" 
              className="input input--sm"
              value={filters.dataset}
              onChange={(e) => handleChange('dataset', e.target.value)}
            >
              <option value="all">Todos los conjuntos de datos</option>
              <option value="finance">Finanzas</option>
              <option value="hr">HR</option>
              <option value="sales">Ventas</option>
              <option value="support">Soporte</option>
            </select>
          </div>

          <div className="reports-filter">
            <label className="label" htmlFor="fActor">Actor</label>
            <select 
              id="fActor" 
              className="input input--sm"
              value={filters.actor}
              onChange={(e) => handleChange('actor', e.target.value)}
            >
              <option value="all">Todas las rutas</option>
              <option value="admin">Admin</option>
              <option value="analyst">Analista</option>
              <option value="viewer">Espectador</option>
            </select>
          </div>

          <div className="reports-filter">
            <label className="label" htmlFor="fOutcome">Resultado</label>
            <select 
              id="fOutcome" 
              className="input input--sm"
              value={filters.outcome}
              onChange={(e) => handleChange('outcome', e.target.value)}
            >
              <option value="all">Todos</option>
              <option value="success">Éxito</option>
              <option value="denied">Denegado</option>
              <option value="failed">Fallida</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportsFilters;