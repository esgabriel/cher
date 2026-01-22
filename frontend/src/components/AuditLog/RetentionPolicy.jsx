import { useState } from 'react';

const RetentionPolicy = ({ policy }) => {
  const defaultPolicy = {
    logsRetention: '365 dias',
    exportsRetention: '30 dias',
    evidenceRetention: '90 dias'
  };

  const data = policy || defaultPolicy;

  return (
    <section className="card audit-retention" aria-label="Retention policy">
      <div className="card__header">
        <h2 className="card__title">Política de retención</h2>
      </div>
      <div className="card__body">
        <dl className="meta-grid">
          <div className="meta-item">
            <dt>Registros conservados para</dt>
            <dd>{data.logsRetention}</dd>
          </div>
          <div className="meta-item">
            <dt>Exportaciones retenidas para</dt>
            <dd>{data.exportsRetention}</dd>
          </div>
          <div className="meta-item">
            <dt>Archivos PDF de evidencia</dt>
            <dd>{data.evidenceRetention}</dd>
          </div>
        </dl>
        <div className="form-help">
          <a className="link link--strong" href="/admin/security-policies">
            Ver políticas de seguridad →
          </a>
        </div>
      </div>
    </section>
  );
};

export default RetentionPolicy;