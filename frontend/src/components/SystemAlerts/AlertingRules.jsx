const AlertingRules = ({ rules = [] }) => {
  const defaultRules = [
    {
      name: 'SLA de cartera de exportaciones',
      category: 'Fiabilidad',
      severity: 'Critico',
      severityColor: 'error',
      condition: 'Profundidad de cola > 10k durante 5m',
      routing: 'Correo electrónico + Slack (On-call)',
      status: 'Habilitado'
    },
    {
      name: 'Ráfaga de inicios de sesión fallidos',
      category: 'Seguridad',
      severity: 'Alto',
      severityColor: 'warn',
      condition: '> 20 fallos / 10m / usuario',
      routing: 'Canal de seguridad',
      status: 'Habilitado'
    },
    {
      name: 'Tasa de error de importación',
      category: 'Fiabilidad',
      severity: 'Alto',
      severityColor: 'warn',
      condition: 'Tasa de error > 2% para 10 m',
      routing: 'canal de operaciones',
      status: 'Habilitado'
    }
  ];

  const displayRules = rules.length > 0 ? rules : defaultRules;

  return (
    <section className="card rules-card" aria-label="Alerting rules">
      <div className="card__header rules-card__header">
        <div>
          <h2 className="card__title">Reglas de alerta</h2>
          <div className="rules-card__subtitle">Configurar umbrales y enrutamiento para notificaciones.</div>
        </div>

        <div className="rules-card__cta">
          <button className="btn btn--secondary btn--fit" type="button">Create rule</button>
        </div>
      </div>

      <div className="card__body">
        <div className="table-scroll" role="region" aria-label="Rules table">
          <table className="table rules-table">
            <thead>
              <tr>
                <th>Nombre de la regla</th>
                <th>Categoria</th>
                <th>Gravedad</th>
                <th>Condición</th>
                <th>Enrutamiento</th>
                <th>Estado</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {displayRules.map((rule, idx) => (
                <tr key={idx}>
                  <td>{rule.name}</td>
                  <td>{rule.category}</td>
                  <td>
                    <span className={`pill pill--${rule.severityColor} pill--sm`}>
                      {rule.severity}
                    </span>
                  </td>
                  <td>{rule.condition}</td>
                  <td>{rule.routing}</td>
                  <td>
                    <span className="pill pill--ok pill--sm">{rule.status}</span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="chip" type="button">Editar</button>
                      <button className="chip" type="button">Desactivar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="form-help">
          Los cambios de enrutamiento surten efecto inmediatamente. Las modificaciones de las reglas se registran.
        </div>
      </div>
    </section>
  );
};


export default AlertingRules;