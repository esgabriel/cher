const AuditKPIs = ({ kpis }) => {
  const defaultKPIs = {
    events24h: 1284,
    highRisk: 7,
    exports: 34,
    failedAuth: 12
  };

  const data = kpis || defaultKPIs;

  return (
    <div className="audit-kpis" aria-label="KPIs">
      <div className="card kpi kpi--blue">
        <div className="kpi__label">Eventos (24h)</div>
        <div className="kpi__value">{data.events24h.toLocaleString()}</div>
      </div>

      <div className="card kpi kpi--orange">
        <div className="kpi__label">Eventos de alto riesgo</div>
        <div className="kpi__value">{data.highRisk}</div>
      </div>

      <div className="card kpi kpi--purple">
        <div className="kpi__label">Exportaciones registradas</div>
        <div className="kpi__value">{data.exports}</div>
      </div>

      <div className="card kpi kpi--green">
        <div className="kpi__label">Autorización fallida</div>
        <div className="kpi__value">{data.failedAuth}</div>
      </div>
    </div>
  );
};

export default AuditKPIs;