const ReportsMobile = ({ reports }) => {
  const defaultReports = [
    {
      id: 1,
      title: 'Validation throughput',
      meta: 'Download · Logged',
      status: 'listo',
      action: 'Download'
    },
    {
      id: 2,
      title: 'Export activity',
      meta: 'Download · Logged',
      status: 'listo',
      action: 'Download'
    },
    {
      id: 3,
      title: 'Access anomalies',
      meta: 'Download · Logged',
      status: 'running',
      action: 'View'
    }
  ];

  const data = reports || defaultReports;

  const getStatusClass = (status) => {
    if (status === 'listo') return 'pill--ok';
    if (status === 'running') return 'pill--info';
    if (status === 'failed') return 'pill--error';
    return 'pill--muted';
  };

  const getStatusLabel = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <section className="reports-mobile" aria-label="Reports mobile preview">
      <div className="reports-mobile__filter pill pill--muted">
        Last 7 days • All datasets
      </div>

      <div className="reports-mobile__cards">
        {data.map((report) => (
          <div key={report.id} className="card reports-mcard">
            <div className="reports-mcard__top">
              <div className="reports-mcard__title">{report.title}</div>
              <span className={`pill ${getStatusClass(report.status)}`}>
                {getStatusLabel(report.status)}
              </span>
            </div>
            <div className="reports-mcard__meta">{report.meta}</div>
            <div className="reports-mcard__actions">
              <button className="btn btn--secondary btn--fit" type="button">
                {report.action}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReportsMobile;