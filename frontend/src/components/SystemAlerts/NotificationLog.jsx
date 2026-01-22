
const NotificationLog = ({ notifications = [] }) => {
  const defaultNotifications = [
    {
      time: '09:20',
      severity: 'CRITICAL',
      title: 'Atraso en la cola de exportaciones',
      meta: 'Sent to On-call (Email + Slack)'
    },
    {
      time: '09:02',
      severity: 'HIGH',
      title: 'Se detectaron intentos de inicio de sesión fallidos',
      meta: 'Sent to Security (Slack)'
    },
    {
      time: 'Yesterday 22:11',
      severity: 'MEDIUM',
      title: 'Reintentos de webhook elevados',
      meta: 'Muted by Ops Admin'
    }
  ];

  const displayNotifications = notifications.length > 0 ? notifications : defaultNotifications;

  return (
    <section className="card notify-card" aria-label="Notification log">
      <div className="card__header">
        <h2 className="card__title">Notification log</h2>
        <div className="rules-card__subtitle">Qué se envió, a quién y por qué (solo lectura).</div>
      </div>

      <div className="card__body">
        <ul className="audit-list" aria-label="Recent notifications">
          {displayNotifications.map((notification, idx) => (
            <li className="audit-item" key={idx}>
              <span className="alert__dot" aria-hidden="true"></span>
              <div>
                <div className="audit-item__title">
                  {notification.time} — {notification.severity}: {notification.title}
                </div>
                <div className="audit-item__meta">{notification.meta}</div>
              </div>
            </li>
          ))}
        </ul>

        <div className="form-help">
          Solo identificadores enmascarados (e.g., <code>user***@corp.com</code>). No sensitive payloads displayed.
        </div>
      </div>
    </section>
  );
};

export default NotificationLog;