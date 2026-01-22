import { useState } from 'react';

const AlertsFilters = ({ onFiltersChange }) => {
  const [filters, setFilters] = useState({
    search: '',
    severity: 'all',
    category: 'all',
    status: 'open',
    timeRange: 'last24h',
    onlyMyAcknowledgements: false
  });

  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleClear = () => {
    const cleared = {
      search: '',
      severity: 'all',
      category: 'all',
      status: 'open',
      timeRange: 'last24h',
      onlyMyAcknowledgements: false
    };
    setFilters(cleared);
    onFiltersChange?.(cleared);
  };

  return (
    <section className="card alerts-filters" aria-label="Filters">
      <div className="card__header">
        <h2 className="card__title">Filtros</h2>
      </div>

      <div className="card__body">
        <div className="alerts-filters__row">
          <div>
            <label className="label" htmlFor="alertSearch">Buscar</label>
            <input
              id="alertSearch"
              className="input input--sm"
              type="search"
              placeholder='Alertas de búsqueda: "exportaciones", "OTP", "límite de velocidad", "conjunto de datos"...'
              autoComplete="off"
              value={filters.search}
              onChange={(e) => handleChange('search', e.target.value)}
            />
          </div>

          <div>
            <label className="label" htmlFor="sev">Gravedad</label>
            <select 
              id="sev" 
              className="input input--sm"
              value={filters.severity}
              onChange={(e) => handleChange('severity', e.target.value)}
            >
              <option value="all">Todos</option>
              <option value="critical">Critico</option>
              <option value="high">Alto</option>
              <option value="medium">Medio</option>
              <option value="low">Bajo</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="cat">Categoria</label>
            <select 
              id="cat" 
              className="input input--sm"
              value={filters.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              <option value="all">Todo</option>
              <option value="security">seguridad</option>
              <option value="reliability">fiabilidad</option>
              <option value="data">datos</option>
              <option value="billing">facturación</option>
              <option value="integrations">integraciones</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="status">Status</label>
            <select 
              id="status" 
              className="input input--sm"
              value={filters.status}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              <option value="open">abierto</option>
              <option value="acknowledged">Admitido</option>
              <option value="resolved">Resuelto</option>
              <option value="muted">Apagado</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="range">Rango de tiempo</label>
            <select 
              id="range" 
              className="input input--sm"
              value={filters.timeRange}
              onChange={(e) => handleChange('timeRange', e.target.value)}
            >
              <option value="last1h">Última 1h</option>
              <option value="last24h">Última 24h</option>
              <option value="last7d">Última 7d</option>
              <option value="last30d">Última 30d</option>
            </select>
          </div>

          <div className="alerts-filters__clear">
            <button 
              className="btn btn--secondary btn--fit" 
              type="button"
              onClick={handleClear}
            >
              Limpiar
            </button>
          </div>
        </div>

        <div className="alerts-filters__foot">
          <label className="check">
            <input 
              className="check__input" 
              type="checkbox"
              checked={filters.onlyMyAcknowledgements}
              onChange={(e) => handleChange('onlyMyAcknowledgements', e.target.checked)}
            />
            <span className="check__text">Mostrar solo mis agradecimientos</span>
          </label>

          <div className="form-help">
            Las cargas útiles sensibles están ocultas. Los identificadores están enmascarados. (e.g., <code>user***@corp.com</code>, <code>172.16.***.***</code>).
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlertsFilters;