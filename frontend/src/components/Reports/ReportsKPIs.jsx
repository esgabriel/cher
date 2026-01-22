const ReportsKPIs = ({ kpis }) => {
  const defaultKPIs = {
    exports: 128,
    documentsViewed: 2341,
    downloads: 412,
    deniedActions: 17
  };

  const data = kpis || defaultKPIs;

  return (
    <section className="reports-kpis" aria-label="KPI tiles">
      <div className="reports-kpis__grid">
        <div className="card kpi kpi--blue" aria-label="Exports KPI">
          <div className="kpi__top">
            <div>
              <div className="kpi__label">Exportaciones (7d)</div>
              <div className="kpi__value">{data.exports}</div>
            </div>
          </div>
        </div>

        <div className="card kpi kpi--green" aria-label="Documents viewed KPI">
          <div className="kpi__top">
            <div>
              <div className="kpi__label">Documentos vistos</div>
              <div className="kpi__value">{data.documentsViewed.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div className="card kpi kpi--purple" aria-label="Downloads KPI">
          <div className="kpi__top">
            <div>
              <div className="kpi__label">Descargas</div>
              <div className="kpi__value">{data.downloads}</div>
            </div>
          </div>
        </div>

        <div className="card kpi kpi--orange" aria-label="Denied actions KPI">
          <div className="kpi__top">
            <div>
              <div className="kpi__label">Acciones denegadas</div>
              <div className="kpi__value">{data.deniedActions}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportsKPIs;