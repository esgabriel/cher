const ReportsHighlights = ({ chartData, topActors }) => {
  const defaultChartData = [
    { day: 'Lun', height: 28 },
    { day: 'Mar', height: 44 },
    { day: 'Mié', height: 34 },
    { day: 'Jue', height: 52 },
    { day: 'Vie', height: 68 },
    { day: 'Sáb', height: 58 },
    { day: 'Dom', height: 76 }
  ];

  const defaultTopActors = [
    { email: 'j.smith@corp.com', role: 'Admin', exports: 24, denied: 3 },
    { email: 'm.hernandez@corp.com', role: 'Analyst', exports: 18, denied: 1 },
    { email: 'a.lee@corp.com', role: 'Admin', exports: 16, denied: 0 },
    { email: 'c.khan@corp.com', role: 'Viewer', exports: 11, denied: 2 }
  ];

  const chart = chartData || defaultChartData;
  const actors = topActors || defaultTopActors;

  return (
    <section className="card reports-highlights" aria-label="Highlights">
      <div className="card__header">
        <h2 className="card__title">Highlights</h2>
      </div>

      <div className="card__body">
        <div className="reports-highlights__grid">
          {/* Mini chart */}
          <div className="reports-chart" aria-label="Exports per day chart">
            <div className="reports-chart__title">Exportaciones por día (masked)</div>

            <div className="reports-bars" role="img" aria-label="Bar chart Mon to Sun">
              {chart.map((item, index) => (
                <div 
                  key={index} 
                  className="reports-bar" 
                  style={{ '--h': `${item.height}%` }}
                >
                  <span className="reports-bar__cap"></span>
                </div>
              ))}
            </div>

            <div className="reports-chart__axis" aria-hidden="true">
              {chart.map((item, index) => (
                <span key={index}>{item.day}</span>
              ))}
            </div>
          </div>

          {/* Top actors table */}
          <div className="reports-topactors" aria-label="Top actors">
            <div className="reports-chart__title">Top actors</div>

            <div className="table-scroll reports-topactors__scroll" role="region" aria-label="Top actors table">
              <table className="table table--compact">
                <thead>
                  <tr>
                    <th>Usuario</th>
                    <th>Rol</th>
                    <th>Esportaciones</th>
                    <th>Denegada</th>
                  </tr>
                </thead>
                <tbody>
                  {actors.map((actor, index) => (
                    <tr key={index}>
                      <td>{actor.email}</td>
                      <td>{actor.role}</td>
                      <td>{actor.exports}</td>
                      <td>{actor.denied}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportsHighlights;