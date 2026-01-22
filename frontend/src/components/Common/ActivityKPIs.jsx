import React from 'react';


const KPICard = ({ label, value, note, colorClass, ariaLabel }) => (
  <div className={`card kpi ${colorClass}`} aria-label={ariaLabel}>
    <div className="kpi__top">
      <div>
        <div className="kpi__label">{label}</div>
        <div className="kpi__value">{value}</div>
        {note && <div className="myact-kpiNote">{note}</div>}
      </div>
    </div>
  </div>
);

const ActivityKPIs = () => {
  const kpiData = [
    {
      label: 'Eventos (7d)',
      value: '148',
      colorClass: 'kpi--blue',
      ariaLabel: 'Events (7d)'
    },
    {
      label: 'Exportaciones (30d)',
      value: '6',
      colorClass: 'kpi--purple',
      ariaLabel: 'Exports (30d)'
    },
    {
      label: 'Intentos fallidos',
      value: '2',
      colorClass: 'kpi--orange',
      ariaLabel: 'Failed attempts (30d)'
    },
    {
      label: 'Último inicio de sesión',
      value: 'Dec 20',
      note: '9:14 PM',
      colorClass: 'kpi--green',
      ariaLabel: 'Last sign-in'
    }
  ];

  return (
    <section className="myact-kpis" aria-label="KPI summary">
      {kpiData.map((kpi, index) => (
        <KPICard 
          key={index}
          label={kpi.label}
          value={kpi.value}
          note={kpi.note}
          colorClass={kpi.colorClass}
          ariaLabel={kpi.ariaLabel}
        />
      ))}
    </section>
  );
};

export default ActivityKPIs;