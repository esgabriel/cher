import { useState } from 'react';

const AlertsTable = ({ alerts, onSelectAlert }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    setSelectedIds(checked ? alerts.map(a => a.id) : []);
  };

  const handleSelectOne = (id) => {
    const newSelected = selectedIds.includes(id)
      ? selectedIds.filter(i => i !== id)
      : [...selectedIds, id];
    setSelectedIds(newSelected);
    setSelectAll(newSelected.length === alerts.length);
  };

  const getSeverityClass = (severity) => {
    if (severity === 'Crítico') return 'pill--error';
    if (severity === 'Alto') return 'pill--warn';
    if (severity === 'Medio') return 'pill--info';
    return 'pill--neutral';
  };

  const getStatusClass = (status) => {
    if (status === 'Abierto') return 'pill--info';
    if (status === 'Acknowledged') return 'pill--ok';
    if (status === 'Resolved') return 'pill--ok';
    return 'pill--neutral';
  };

  return (
    <section className="card alerts-table-card" aria-label="Alerts table">
      <div className="card__header alerts-table-card__header">
        <div>
          <h2 className="card__title">Alertas</h2>
          <div className="alerts-table-card__subtitle">
            Filas seleccionables · Reconocimiento masivo de registros en el registro de auditoría
          </div>
        </div>

        <div className="alerts-table-card__meta">
          <span className="pill pill--muted pill--sm">
            Mostrando: <strong>{alerts.length}</strong>
          </span>
          <span className="pill pill--muted pill--sm">
            Abierto: <strong>{alerts.filter(a => a.status === 'open').length}</strong>
          </span>
        </div>
      </div>

      <div className="card__body">
        <div className="table-scroll" role="region" aria-label="Alerts table scroll">
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: '44px' }}>
                  <span className="sr-only">Select</span>
                  <input 
                    className="table-check" 
                    type="checkbox" 
                    aria-label="Select all"
                    checked={selectAll}
                    onChange={handleSelectAll}
                  />
                </th>
                <th>Gravedad</th>
                <th>Título</th>
                <th>Servicio</th>
                <th>Estado</th>
                <th>Triggered</th>
                <th>Owner</th>
                <th style={{ textAlign: 'right' }}>Acción</th>
              </tr>
            </thead>

            <tbody>
              {alerts.map((alert) => (
                <tr key={alert.id}>
                  <td>
                    <input 
                      className="table-check" 
                      type="checkbox"
                      aria-label={`Select alert ${alert.title}`}
                      checked={selectedIds.includes(alert.id)}
                      onChange={() => handleSelectOne(alert.id)}
                    />
                  </td>
                  <td>
                    <span className={`pill ${getSeverityClass(alert.severity)} pill--sm`}>
                      {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                    </span>
                  </td>
                  <td>{alert.title}</td>
                  <td>{alert.service}</td>
                  <td>
                    <span className={`pill ${getStatusClass(alert.status)} pill--sm`}>
                      {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                    </span>
                  </td>
                  <td>{alert.triggered}</td>
                  <td>{alert.owner}</td>
                  <td>
                    <div className="table-actions">
                      <button 
                        className="chip" 
                        type="button"
                        onClick={() => onSelectAlert(alert)}
                      >
                        Vista
                      </button>
                      {alert.status === 'open' && (
                        <button className="chip" type="button">
                          Acknowledge
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="form-help">
          Consejo: Las acciones en masa solo deben utilizarse después de verificar el alcance del impacto. Todas las acciones se registran.
        </div>
      </div>
    </section>
  );
};

export default AlertsTable;