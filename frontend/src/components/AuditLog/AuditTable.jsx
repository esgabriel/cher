import { useState } from 'react';

const AuditTable = ({ events: propEvents, onSelectEvent }) => {
  const defaultEvents = [
    {
      id: 'EVT-9F2A1',
      time: '2025-12-21 10:18',
      actor: 'Admin 01',
      actorRole: 'Admin',
      action: 'Approved validation',
      target: 'VAL-10482',
      outcome: 'Success',
      risk: 'High',
      source: '189.***.***.21 · Chrome',
      location: 'MX · CDMX'
    },
    {
      id: 'EVT-9F19C',
      time: '2025-12-21 09:57',
      actor: 'User 07',
      actorRole: 'Standard',
      action: 'Downloaded export',
      target: 'EXP-20411',
      outcome: 'Success',
      risk: 'Medium',
      source: '201.***.***.08 · Safari',
      location: 'MX · QRO'
    },
    {
      id: 'EVT-9F102',
      time: '2025-12-21 09:40',
      actor: 'User 12',
      actorRole: 'Standard',
      action: 'Login attempt',
      target: 'Account',
      outcome: 'Failed',
      risk: 'Low',
      source: '10.***.***.44 · Edge',
      location: 'US · TX'
    },
    {
      id: 'EVT-9F0D3',
      time: '2025-12-21 09:32',
      actor: 'Admin 01',
      actorRole: 'Admin',
      action: 'Revoked sessions',
      target: 'USR-1007',
      outcome: 'Success',
      risk: 'High',
      source: '189.***.***.21 · Chrome',
      location: 'MX · CDMX'
    }
  ];

  const events = propEvents || defaultEvents;
  const [selectedId, setSelectedId] = useState(events[0]?.id);
  const [searchQuery, setSearchQuery] = useState('');

  const handleRowClick = (event) => {
    setSelectedId(event.id);
    onSelectEvent?.(event);
  };

  const handleCopyEventId = (eventId) => {
    navigator.clipboard.writeText(eventId);
    // mostrar un toast de "Copied!"
  };

  const getRiskClass = (risk) => {
    if (risk === 'Alto') return 'pill--warn';
    if (risk === 'Medio') return 'pill--neutral';
    return 'pill--muted';
  };

  const getOutcomeClass = (outcome) => {
    if (outcome === 'éxito') return 'pill--ok';
    if (outcome === 'fallido') return 'pill--error';
    return 'pill--muted';
  };

  return (
    <section className="card audit-tableCard" aria-label="Events table">
      <div className="card__header">
        <div className="audit-tableHead">
          <div>
            <h2 className="card__title">Eventos</h2>
            <div className="form-help">
              Haga clic en un evento para ver el contexto completo y la evidencia.
            </div>
          </div>
          <div className="audit-tableTools" aria-label="Table tools">
            <input
              className="input input--sm"
              type="search"
              placeholder="Search in table…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card__body">
        <div className="table-scroll" role="region" aria-label="Audit events table">
          <table className="table">
            <thead>
              <tr>
                <th>Tiempo</th>
                <th>Actor</th>
                <th>Acción</th>
                <th>Objetivo</th>
                <th>Resultado</th>
                <th>Riesgo</th>
                <th>Fuente</th>
                <th>Ubicación</th>
                <th>ID de evento</th>
                <th>⋯</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr
                  key={event.id}
                  className={`audit-row ${selectedId === event.id ? 'is-selected' : ''}`}
                  onClick={() => handleRowClick(event)}
                  style={{ cursor: 'pointer' }}
                >
                  <td>{event.time}</td>
                  <td>
                    {event.actorName}{' '} 
                    <span className="pill pill--muted">{event.actorRole}</span>
                  </td>
                  <td>{event.action}</td>
                  <td><code>{event.target}</code></td>
                  <td>
                    <span className={`pill ${getOutcomeClass(event.outcome)}`}>
                      {event.outcome}
                    </span>
                  </td>
                  <td>
                    <span className={`pill ${getRiskClass(event.risk)}`}>
                      {event.risk}
                    </span>
                  </td>
                  <td>{event.source}</td>
                  <td>{event.location}</td>
                  <td>
                    <code>{event.id}</code>
                    <button
                      className="chip"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyEventId(event.id);
                      }}
                    >
                      Copiar
                    </button>
                  </td>
                  <td>
                    <button className="chip" type="button">⋯</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer" aria-label="Pagination">
          <div className="form-help">Filas por página: <strong>25</strong></div>
          <div className="form-help">
            Mostrando <strong>1–25</strong> de <strong>3,418</strong>
          </div>
          <div className="pager" aria-label="Pages">
            <button className="chip" type="button">&lt;</button>
            <button className="chip" type="button" aria-current="page">1</button>
            <button className="chip" type="button">2</button>
            <button className="chip" type="button">3</button>
            <button className="chip" type="button">&gt;</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuditTable;