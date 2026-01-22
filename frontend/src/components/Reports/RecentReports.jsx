const RecentReports = ({ reports }) => {
  const defaultReports = [
    {
      id: 1,
      title: 'Rendimiento de validación: últimos 7 días',
      meta: 'Todos los conjuntos de datos · Listo · Hace 2m',
      status: 'listo',
      actions: ['Vista', 'Descarga']
    },
    {
      id: 2,
      title: 'Actividad exportadora — Conjunto de datos financieros',
      meta: 'Finanzas · Listo · hace 1 h',
      status: 'listo',
      actions: ['Vista', 'Descarga']
    },
    {
      id: 3,
      title: 'Anomalías de acceso: acciones del administrador',
      meta: 'Admin · Running · Just now',
      status: 'running',
      actions: ['Vista']
    },
    {
      id: 4,
      title: 'Quarterly compliance summary',
      meta: 'Failed · Yesterday',
      status: 'fallido',
      actions: ['view-details', 'retry']
    }
  ];

  const data = reports || defaultReports;

  const getStatusClass = (status) => {
    if (status === 'listo') return 'pill--ok';
    if (status === 'running') return 'pill--info';
    if (status === 'fallido') return 'pill--error';
    return 'pill--muted';
  };

  const getStatusLabel = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <aside className="card reports-recent" aria-label="Recent reports">
      <div className="card__header">
        <h2 className="card__title">Reportes Recientes</h2>
        <div className="reports-helper">Las descargas se registran.</div>
      </div>

      <div className="card__body">
        <div className="doc-list" aria-label="Recent reports list">
          {data.map((report) => (
            <div key={report.id} className="doc">
              <div className="doc__left">
                <div className="doc__title">{report.title}</div>
                <div className="doc__meta">{report.meta}</div>
              </div>
              <div className="doc__right">
                <span className={`pill ${getStatusClass(report.status)}`}>
                  {getStatusLabel(report.status)}
                </span>
                <div className="reports-recent__links">
                  {report.actions.map((action, index) => (
                    <span key={action}>
                      {index > 0 && <span className="reports-dot">•</span>}
                      <a className="link link--strong" href="#">
                        {action === 'view-details' ? 'Ver Detalles' : 
                         action.charAt(0).toUpperCase() + action.slice(1)}
                      </a>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default RecentReports;