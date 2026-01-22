const AlertsKPIs = ({ kpis }) => {
  const defaultKPIs = {
    openAlerts: { value: 7, hint: '2 críticos · 3 altos · 2 medios' },
    incidents24h: { value: 3, hint: '1 en curso · 2 resueltos' },
    lastNotification: { value: '2m', hint: 'Correo electrónico + Slack' },
    avgAcknowledgeTime: { value: '4m 12s', hint: 'últimos 7 días' }
  };

  const data = kpis || defaultKPIs;

  return (
    <section className="alerts-kpis" aria-label="Top summary cards">
      <div className="card kpi kpi--blue" aria-label="Open alerts">
        <div className="kpi__top">
          <div>
            <div className="kpi__label">Alertas abiertas</div>
            <div className="kpi__value">{data.openAlerts.value}</div>
            <div className="kpi__hint">{data.openAlerts.hint}</div>
          </div>
          <div className="kpi__icon" aria-hidden="true">
            <svg className="icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 9v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M10.3 4.3h3.4L21 20H3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="card kpi kpi--purple" aria-label="Incidents 24h">
        <div className="kpi__top">
          <div>
            <div className="kpi__label">Incidencias (24h)</div>
            <div className="kpi__value">{data.incidents24h.value}</div>
            <div className="kpi__hint">{data.incidents24h.hint}</div>
          </div>
          <div className="kpi__icon" aria-hidden="true">
            <svg className="icon" viewBox="0 0 24 24" fill="none">
              <path d="M4 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M4 19h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M8 15l3-3 3 2 4-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="card kpi kpi--green" aria-label="Last notification sent">
        <div className="kpi__top">
          <div>
            <div className="kpi__label">Última notificación enviada</div>
            <div className="kpi__value">{data.lastNotification.value}</div>
            <div className="kpi__hint">{data.lastNotification.hint}</div>
          </div>
          <div className="kpi__icon" aria-hidden="true">
            <svg className="icon" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="2"/>
              <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="card kpi kpi--orange" aria-label="Average time to acknowledge">
        <div className="kpi__top">
          <div>
            <div className="kpi__label">Tiempo promedio para reconocer</div>
            <div className="kpi__value">{data.avgAcknowledgeTime.value}</div>
            <div className="kpi__hint">{data.avgAcknowledgeTime.hint}</div>
          </div>
          <div className="kpi__icon" aria-hidden="true">
            <svg className="icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 8v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9Z" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlertsKPIs;