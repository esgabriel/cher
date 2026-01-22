import { useState } from 'react';

const AuditFilters = ({ onFiltersChange }) => {
  const [filters, setFilters] = useState({
    search: '',
    fromDate: '',
    toDate: '',
    quickFilter: '7d',
    category: 'all',
    actionType: 'all',
    actorRole: 'all',
    outcome: 'all',
    risk: 'all'
  });

  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleQuickFilter = (period) => {
    handleChange('quickFilter', period);
  };

  const handleApply = () => {
    onFiltersChange?.(filters);
  };

  const handleClear = () => {
    const cleared = {
      search: '',
      fromDate: '',
      toDate: '',
      quickFilter: '7d',
      category: 'all',
      actionType: 'all',
      actorRole: 'all',
      outcome: 'all',
      risk: 'all'
    };
    setFilters(cleared);
    onFiltersChange?.(cleared);
  };

  return (
    <div className="audit-filters" aria-label="Advanced filters">
      {/* Top section: Search + Dates + Quick buttons */}
      <div className="audit-filters__top">
        <div className="audit-filters__search">
          <label className="label" htmlFor="auditSearch">búsqueda global</label>
          <input
            id="auditSearch"
            className="input input--sm"
            type="search"
            placeholder="Buscar usuario, ID de caso, ID de archivo, IP, acción…"
            autoComplete="off"
            value={filters.search}
            onChange={(e) => handleChange('search', e.target.value)}
          />
        </div>

        <div className="audit-filters__dates">
          <div>
            <label className="label" htmlFor="auditFrom">De</label>
            <input
              id="auditFrom"
              className="input input--sm"
              type="text"
              placeholder="Últimos 7 dias"
              value={filters.fromDate}
              onChange={(e) => handleChange('fromDate', e.target.value)}
            />
          </div>
          <div>
            <label className="label" htmlFor="auditTo">A</label>
            <input
              id="auditTo"
              className="input input--sm"
              type="text"
              placeholder="Hoy"
              value={filters.toDate}
              onChange={(e) => handleChange('toDate', e.target.value)}
            />
          </div>
        </div>

        <div className="audit-filters__quick" aria-label="Quick chips">
          <button
            className="chip"
            type="button"
            aria-pressed={filters.quickFilter === 'today'}
            onClick={() => handleQuickFilter('today')}
          >
            Hoy
          </button>
          <button
            className="chip"
            type="button"
            aria-pressed={filters.quickFilter === '7d'}
            onClick={() => handleQuickFilter('7d')}
          >
            7d
          </button>
          <button
            className="chip"
            type="button"
            aria-pressed={filters.quickFilter === '30d'}
            onClick={() => handleQuickFilter('30d')}
          >
            30d
          </button>
        </div>
      </div>

      {/* Grid section: Dropdowns */}
      <div className="audit-filters__grid" aria-label="Dropdown filters">
        <div className="audit-filter">
          <label className="label" htmlFor="auditCategory">Categoria</label>
          <select
            id="auditCategory"
            className="input input--sm"
            value={filters.category}
            onChange={(e) => handleChange('category', e.target.value)}
          >
            <option value="all">Todos</option>
            <option value="auth">Autenticación</option>
            <option value="data-import">Importación de datos</option>
            <option value="extraction">Extracción</option>
            <option value="batches">Lotes</option>
            <option value="exports">Exportaciones</option>
            <option value="admin">Admnistrador</option>
            <option value="support">Soporte</option>
          </select>
        </div>

        <div className="audit-filter">
          <label className="label" htmlFor="auditActionType">Tipo de acción</label>
          <select
            id="auditActionType"
            className="input input--sm"
            value={filters.actionType}
            onChange={(e) => handleChange('actionType', e.target.value)}
          >
            <option value="all">Todos</option>
            <option value="create">Crear</option>
            <option value="view">Vista</option>
            <option value="download">Descargar</option>
            <option value="update">Actualizar</option>
            <option value="delete">Eliminar</option>
            <option value="approve">Aprobar</option>
            <option value="reject">Rechazar</option>
            <option value="revoke">Revocar</option>
            <option value="login">Acceso</option>
          </select>
        </div>

        <div className="audit-filter">
          <label className="label" htmlFor="auditActorRole">Actor role</label>
          <select
            id="auditActorRole"
            className="input input--sm"
            value={filters.actorRole}
            onChange={(e) => handleChange('actorRole', e.target.value)}
          >
            <option value="all">Todos</option>
            <option value="admin">Administrador</option>
            <option value="standard">Usuario estándar</option>
          </select>
        </div>

        <div className="audit-filter">
          <label className="label" htmlFor="auditOutcome">Resultado</label>
          <select
            id="auditOutcome"
            className="input input--sm"
            value={filters.outcome}
            onChange={(e) => handleChange('outcome', e.target.value)}
          >
            <option value="all">Todos</option>
            <option value="success">Éxito</option>
            <option value="failed">Falló</option>
            <option value="blocked">Bloqueado</option>
          </select>
        </div>

        <div className="audit-filter">
          <label className="label" htmlFor="auditRisk">Riesgo</label>
          <select
            id="auditRisk"
            className="input input--sm"
            value={filters.risk}
            onChange={(e) => handleChange('risk', e.target.value)}
          >
            <option value="all">Todos</option>
            <option value="low">Baji</option>
            <option value="medium">Medio</option>
            <option value="high">Alto</option>
          </select>
        </div>

        <div className="audit-filters__btns" aria-label="Filter buttons">
          <button className="btn btn--fit" type="button" onClick={handleApply}>
            Aplicar
          </button>
          <button className="btn btn--secondary btn--fit" type="button" onClick={handleClear}>
            Limpiar
          </button>
        </div>
      </div>

      <div className="form-help">
        Los resultados se filtran según las políticas. Algunos campos pueden estar enmascarados.
      </div>
    </div>
  );
};

export default AuditFilters;