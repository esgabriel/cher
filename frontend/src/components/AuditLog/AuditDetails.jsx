import { useState } from 'react';

const AuditDetails = ({ selectedEvent }) => {
  const event = selectedEvent || {
    id: 'EVT-9F2A1',
    timestamp: '2025-12-21 10:18 (UTC-6)',
    outcome: 'success',
    risk: 'high',
    category: 'Validations',
    actor: {
      name: 'Admin 01',
      role: 'Admin',
      sessionId: 'SES-2219'
    },
    action: {
      action: 'Approved validation',
      target: 'VAL-10482',
      reason: '"ID matched. Liveness passed."'
    },
    request: {
      ip: '189...21',
      device: 'Chrome · Windows',
      location: 'MX · CDMX'
    },
    dataAccess: {
      masking: 'ON',
      policy: '"Least privilege enforced"'
    },
    relatedEvents: [
      { title: 'Case opened', meta: 'Earlier context for this decision' },
      { title: 'Document previewed', meta: 'Viewer access logged' },
      { title: 'Decision saved', meta: 'Immutable record appended' }
    ]
  };

  const handleCopyEventId = () => {
    navigator.clipboard.writeText(event.id);
  };

  const getRiskClass = (risk) => {
    if (risk === 'Alto') return 'pill--warn';
    if (risk === 'medium') return 'pill--neutral';
    return 'pill--muted';
  };

  const getOutcomeClass = (outcome) => {
    if (outcome === 'éxito') return 'pill--ok';
    if (outcome === 'fallido') return 'pill--error';
    return 'pill--muted';
  };

  return (
    <aside className="card audit-detailCard" aria-label="Event details">
      <div className="card__header">
        <div className="audit-detailHead">
          <h2 className="card__title">Detalles del evento</h2>
          <div className="audit-detailBadges">
            <span className={`pill ${getOutcomeClass(event.outcome)}`}>
              {event.outcome}
            </span>
            <span className={`pill ${getRiskClass(event.risk)}`}>
              {event.risk}
            </span>
            <span className="pill pill--muted">{event.category}</span>
          </div>
        </div>
      </div>

      <div className="card__body">
        {/* Top meta */}
        <dl className="meta-grid" aria-label="Top meta">
          <div className="meta-item">
            <dt>ID de evento</dt>
            <dd>
              <code>{event.id}</code>{' '}
              <button className="chip" type="button" onClick={handleCopyEventId}>
                Copiar
              </button>
            </dd>
          </div>
          <div className="meta-item">
            <dt>Marca de tiempo</dt>
            <dd>{event.timestamp}</dd>
          </div>
          <div className="meta-item">
            <dt>Resultado</dt>
            <dd>{event.outcome}</dd>
          </div>
          <div className="meta-item">
            <dt>Riesgo</dt>
            <dd>{event.risk}</dd>
          </div>
          <div className="meta-item">
            <dt>Categoria</dt>
            <dd>{event.category}</dd>
          </div>
        </dl>

        {/* Actor section */}
        <div className="audit-detailSection">
          <div className="label">Actor</div>
          <dl className="meta-grid">
            <div className="meta-item">
              <dt>Nombre</dt>
              <dd>{event.actor.name}</dd>
            </div>
            <div className="meta-item">
              <dt>Role</dt>
              <dd>{event.actor.role}</dd>
            </div>
            <div className="meta-item">
              <dt>ID de sesión</dt>
              <dd>
                <code>{event.actor.sessionId}</code>{' '}
                <span className="pill pill--muted">masked</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Action section */}
        <div className="audit-detailSection">
          <div className="label">Acción</div>
          <dl className="meta-grid">
            <div className="meta-item">
              <dt>Acción</dt>
              <dd>{event.action.action}</dd>
            </div>
            <div className="meta-item">
              <dt>Objetivo</dt>
              <dd><code>{event.action.target}</code></dd>
            </div>
            <div className="meta-item">
              <dt>Razón</dt>
              <dd>{event.action.reason}</dd>
            </div>
          </dl>
        </div>

        {/* Request context */}
        <div className="audit-detailSection">
          <div className="label">Solicitar contexto</div>
          <dl className="meta-grid">
            <div className="meta-item">
              <dt>IP</dt>
              <dd>{event.request.ip}</dd>
            </div>
            <div className="meta-item">
              <dt>Dispositivo</dt>
              <dd>{event.request.device}</dd>
            </div>
            <div className="meta-item">
              <dt>Ubicación</dt>
              <dd>
                {event.request.location}{' '}
                <span className="pill pill--muted">approx.</span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Data access */}
        <div className="audit-detailSection">
          <div className="label">Acceso a datos</div>
          <dl className="meta-grid">
            <div className="meta-item">
              <dt>Enmascaramiento de datos</dt>
              <dd>{event.dataAccess.masking}</dd>
            </div>
            <div className="meta-item">
              <dt>Política</dt>
              <dd>{event.dataAccess.policy}</dd>
            </div>
          </dl>
        </div>

        {/* Evidence */}
        <div className="audit-detailSection">
          <div className="label">Evidencia</div>
          <div className="audit-detailActions">
            <button className="btn btn--fit" type="button">
              Exportar evidencia (PDF)
            </button>
            <button className="btn btn--secondary btn--fit" type="button">
              Copiar la carga útil JSON
            </button>
            <button className="btn btn--secondary btn--fit" type="button">
              Ver eventos relacionados
            </button>
          </div>

          <ul className="audit-list" aria-label="Related events">
            {event.relatedEvents.map((relEvent, index) => (
              <li key={index} className="audit-item">
                <span className="alert__dot" aria-hidden="true"></span>
                <div>
                  <div className="audit-item__title">{relEvent.title}</div>
                  <div className="audit-item__meta">{relEvent.meta}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
};

export default AuditDetails;