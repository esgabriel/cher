import React, { useState } from 'react';

const AlertDetail = ({ alert }) => {
  const [note, setNote] = useState('');

  if (!alert) {
    return (
      <aside className="card alerts-detail-card" aria-label="Alert details">
        <div className="card__body">
          <p className="text-center text-gray-500">Select an alert to view details</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="card alerts-detail-card" aria-label="Alert details">
      <div className="card__header">
        <div className="alerts-detail__head">
          <div>
            <h2 className="card__title">{alert.title}</h2>
            <div className="alerts-detail__badges" aria-label="Status and severity">
              <span className={`pill pill--${alert.statusColor} pill--sm`}>{alert.status}</span>
              <span className={`pill pill--${alert.severityColor} pill--sm`}>{alert.severity}</span>
            </div>
          </div>
          <div className="alerts-detail__mini">
            <span className="pill pill--muted pill--sm">RBAC</span>
          </div>
        </div>
      </div>

      <div className="card__body">
        <dl className="meta-grid" aria-label="Alert metadata">
          <div className="meta-item">
            <dt>ID de alerta</dt>
            <dd>{alert.id}</dd>
          </div>
          <div className="meta-item">
            <dt>Comenzó</dt>
            <dd>{alert.started}</dd>
          </div>
          <div className="meta-item">
            <dt>visto por última vez</dt>
            <dd>{alert.lastSeen}</dd>
          </div>
          <div className="meta-item">
            <dt>Owner</dt>
            <dd>{alert.owner}</dd>
          </div>
        </dl>

        <div className="alerts-detail__section">
          <div className="callout" aria-label="Description">
            <span className="callout__icon" aria-hidden="true">
              <svg className="icon" viewBox="0 0 24 24" fill="none">
                <path d="M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 8v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </span>
            <div className="callout__desc">{alert.description}</div>
          </div>
        </div>

        {alert.impact && (
          <div className="alerts-detail__section">
            <h3 className="alerts-subtitle">Impacto</h3>
            <dl className="meta-grid" aria-label="Impact details">
              <div className="meta-item">
                <dt>Usuarios afectados</dt>
                <dd>{alert.impact.users}</dd>
              </div>
              <div className="meta-item">
                <dt>Riesgo de SLA</dt>
                <dd>{alert.impact.slaRisk}</dd>
              </div>
              <div className="meta-item">
                <dt>Regiones afectadas</dt>
                <dd>{alert.impact.regions}</dd>
              </div>
              <div className="meta-item">
                <dt>Característica relacionada</dt>
                <dd>{alert.impact.feature}</dd>
              </div>
            </dl>
          </div>
        )}

        {alert.signals && (
          <div className="alerts-detail__section">
            <h3 className="alerts-subtitle">Señales</h3>
            <dl className="meta-grid" aria-label="Signals">
              {Object.entries(alert.signals).map(([key, value]) => (
                <div className="meta-item" key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="alerts-detail__section">
          <h3 className="alerts-subtitle">Acciones rápidas</h3>
          <div className="alerts-detail__actions" aria-label="Quick actions">
            <button className="btn btn--fit" type="button">Acknowledge</button>
            <button className="btn btn--secondary btn--fit" type="button">Silencio 1h</button>
            <button className="btn btn--secondary btn--fit" type="button">Escalar</button>
          </div>

          <div className="alerts-detail__links" aria-label="Links">
            <a className="link link--strong" href="admin-audit-log.html">Ver en el registro de auditoría →</a>
            <a className="link link--strong" href="#">Incidente abierto →</a>
          </div>
        </div>

        <div className="alerts-detail__section" aria-label="Internal note">
          <label className="label" htmlFor="note">Notas / comentarios internos</label>
          <textarea
            id="note"
            className="textarea"
            rows="3"
            placeholder="Agregar una nota para el equipo (registrada en el registro de auditoría)…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <div className="alerts-detail__noteActions">
            <button className="btn btn--fit" type="button">Save note</button>
          </div>

          <div className="form-help">
            Las notas no deben incluir cargas útiles confidenciales (solo identificaciones enmascaradas).
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AlertDetail;