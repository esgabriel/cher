const ActivityFilters = ({ onFilterChange }) => {
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    // Si es checkbox usa 'checked', si no 'value'
    const val = type === 'checkbox' ? checked : value;
    onFilterChange(id, val);
  };

  return (
    <section className="card myact-filters" aria-label="Filters">
      <div className="card__body">
        <div className="myact-filters__row">
          <div className="myact-filters__search">
            <label className="sr-only" htmlFor="actSearch">Search activity</label>
            <input
              id="actSearch"
              className="input input--sm"
              type="search"
              placeholder="Acciones de búsqueda, archivos, IDs…"
              onChange={handleChange}
            />
          </div>

          <div className="myact-filters__field">
            <label className="sr-only" htmlFor="actType">Action</label>
            <select id="actType" className="input input--sm" onChange={handleChange}>
              <option value="all">Todas</option>
              <option value="auth">Autenticación</option>
              <option value="import">Importar</option>
            </select>
          </div>

          <div className="myact-filters__field">
            <label className="sr-only" htmlFor="fromDate">From</label>
            <input id="fromDate" className="input input--sm" type="date" onChange={handleChange} />
          </div>

          <div className="myact-filters__field">
            <label className="sr-only" htmlFor="toDate">To</label>
            <input id="toDate" className="input input--sm" type="date" onChange={handleChange} />
          </div>

          <label className="check myact-filters__toggle">
            <input id="onlyFailed" className="check__input" type="checkbox" onChange={handleChange} />
            <span className="check__text">Sólo falló</span>
          </label>

          <button className="chip myact-filters__clear" type="button">Limpiar filtros</button>
        </div>
      </div>
    </section>
  );
};



export default ActivityFilters;