import { useState, useEffect } from 'react';
import AppHero from '../../components/Common/AppHero.jsx';
import AuditFilters from '../../components/AuditLog/AuditFilters.jsx';
import AuditKPIs from '../../components/AuditLog/AuditKPIs.jsx';
import AuditTable from '../../components/AuditLog/AuditTable.jsx';
import AuditDetails from '../../components/AuditLog/AuditDetails.jsx';
import RetentionPolicy from '../../components/AuditLog/RetentionPolicy.jsx';

const MOCK_EVENTS = [
  {
    id: 'EVT-9F2A1',
    time: '2025-12-21 10:18',
    actorName: 'Administrador 01',
    actorRole: 'Administrador',
    action: 'Validación aprobada',
    target: 'VAL-10482',
    outcome: 'éxito',
    risk: 'Alto',
    source: '189.***.***.21 · Chrome',
    location: 'MX · CDMX',
    category: 'validaciones',
    actionType: 'approve',
    timestamp: '2025-12-21 10:18 (UTC-6)',
    actor: {
      name: 'Admin 01',
      role: 'Admin',
      sessionId: 'SES-2219'
    },
    actionDetails: {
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
      policy: '"Se aplica el mínimo privilegio"'
    },
    relatedEvents: [
      { title: 'Caso abierto', meta: 'Contexto anterior de esta decisión' },
      { title: 'Vista previa del documento', meta: 'Acceso del espectador registrado' }
    ],
    details: {
      timestamp: 'Dec 21, 2025 • 10:18:11',
      result: 'Success',
      resource: 'Batches / #1029',
      category: 'validaciones',
      ipMasked: '189.203.***.12',
      location: 'Mexico City, MX (approx.)',
      device: 'Chrome • Windows',
      traceId: 'trc_9f3a...2bd1'
    }
  },
  {
    id: 'EVT-9F19C',
    time: '2025-12-21 09:57',
    actorName: 'Usuario 07',
    actorRole: 'estándar',
    action: 'Validación aprobada',
    target: 'EXP-20411',
    outcome: 'éxito',
    risk: 'Medio',
    source: '201.***.***.08 · Safari',
    location: 'MX · QRO',
    category: 'exports',
    actionType: 'download',
    timestamp: '2025-12-21 09:57 (UTC-6)',
    actor: {
      name: 'User 07',
      role: 'Standard',
      sessionId: 'SES-1156'
    },
    actionDetails: {
      action: 'Downloaded export',
      target: 'EXP-20411',
      reason: '"User requested data export"'
    },
    request: {
      ip: '201...08',
      device: 'Safari · macOS',
      location: 'MX · QRO'
    },
    dataAccess: {
      masking: 'ON',
      policy: '"Standard user access"'
    },
    relatedEvents: [
      { title: 'Export created', meta: 'File generated successfully' }
    ],
    details: {
      timestamp: 'Dec 21, 2025 • 09:58:33',
      result: 'Success',
      resource: 'companies / #16',
      category: 'Data',
      ipMasked: '189.203.***.12',
      location: 'Mexico City, MX (approx.)',
      device: 'Chrome • Windows',
      traceId: 'trc_8e2b...1ac3'
    }
  },
  {
    id: 'EVT-9F102',
    time: '2025-12-21 09:40',
    actorName: 'Usuario 12',
    actorRole: 'estándar',
    action: 'Intento de inicio de sesión',
    target: 'Cuenta',
    outcome: 'fallido',
    risk: 'Bajo',
    source: '10.***.***.44 · Edge',
    location: 'US · TX',
    category: 'auth',
    actionType: 'login',
    timestamp: '2025-12-21 09:40 (UTC-6)',
    actor: {
      name: 'User 12',
      role: 'Standard',
      sessionId: 'N/A'
    },
    actionDetails: {
      action: 'Login attempt',
      target: 'Account',
      reason: '"Invalid credentials"'
    },
    request: {
      ip: '10...44',
      device: 'Edge · Windows',
      location: 'US · TX'
    },
    dataAccess: {
      masking: 'ON',
      policy: '"Login attempt logged"'
    },
    relatedEvents: [],
    details: {
      timestamp: 'Dec 21, 2025 • 09:53:45',
      result: 'Success',
      resource: 'Map columns',
      category: 'Processing',
      ipMasked: '189.203.***.12',
      location: 'Mexico City, MX (approx.)',
      device: 'Chrome • Windows',
      traceId: 'trc_7d1c...0bd2'
    }
  },
  {
    id: 'EVT-9F0D3',
    time: '2025-12-21 09:32',
    actorName: 'Administrador 01',
    actorRole: 'Administrador',
    action: 'Sesiones revocadas',
    target: 'USR-1007',
    outcome: 'éxito',
    risk: 'Alto',
    source: '189.***.***.21 · Chrome',
    location: 'MX · CDMX',
    category: 'admin',
    actionType: 'revoke',
    timestamp: '2025-12-21 09:32 (UTC-6)',
    actor: {
      name: 'Admin 01',
      role: 'Admin',
      sessionId: 'SES-2219'
    },
    actionDetails: {
      action: 'Revoked sessions',
      target: 'USR-1007',
      reason: '"Security breach detected"'
    },
    request: {
      ip: '189...21',
      device: 'Chrome · Windows',
      location: 'MX · CDMX'
    },
    dataAccess: {
      masking: 'ON',
      policy: '"Admin full access"'
    },
    relatedEvents: [
      { title: 'Security alert triggered', meta: 'Unusual activity detected' },
      { title: 'User notified', meta: 'Email sent to user' }
    ],
    details: {
      timestamp: 'Dec 21, 2025 • 09:44:22',
      result: 'Success',
      resource: 'Rule set A',
      category: 'Processing',
      ipMasked: '189.203.***.12',
      location: 'Mexico City, MX (approx.)',
      device: 'Chrome • Windows',
      traceId: 'trc_6c0b...9ce1'
    }
  },
  {
    id: 'EVT-8E891',
    time: '2025-12-21 08:15',
    actorName: 'Usuario 03',
    actorRole: 'estándar',
    action: 'Importar datos',
    target: 'Batch-4521',
    outcome: 'éxito',
    risk: 'Bajo',
    source: '192.***.***.55 · Firefox',
    location: 'MX · GDL',
    category: 'data-import',
    actionType: 'create',
    timestamp: '2025-12-21 08:15 (UTC-6)',
    actor: {
      name: 'User 03',
      role: 'Standard',
      sessionId: 'SES-9987'
    },
    actionDetails: {
      action: 'Import data',
      target: 'Batch-4521',
      reason: '"Monthly data upload"'
    },
    request: {
      ip: '192...55',
      device: 'Firefox · Windows',
      location: 'MX · GDL'
    },
    dataAccess: {
      masking: 'ON',
      policy: '"Standard import permissions"'
    },
    relatedEvents: [
      { title: 'File validated', meta: 'Format check passed' },
      { title: 'Data processed', meta: '1,250 records imported' }
    ],
    details: {
      timestamp: 'Dec 21, 2025 • 09:40:15',
      result: 'Success',
      resource: 'Secure portal',
      category: 'Auth',
      ipMasked: '189.203.***.12',
      location: 'Mexico City, MX (approx.)',
      device: 'Chrome • Windows',
      traceId: 'trc_5b9a...8df0'
    }
  }
];

const AuditLog = () => {
  const [filters, setFilters] = useState({});
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filteredEvents, setFilteredEvents] = useState(MOCK_EVENTS);
  const [kpis, setKpis] = useState(null);

  useEffect(() => {
    document.title = "Audit Log - Data Share";
    document.body.setAttribute('data-page', 'admin-audit-log');
    
    if (MOCK_EVENTS.length > 0) {
      setSelectedEvent(MOCK_EVENTS[0]);
    }
    
    calculateKPIs(MOCK_EVENTS);
    
    return () => {
      document.body.removeAttribute('data-page');
    };
  }, []);

  const calculateKPIs = (events) => {
    const events24h = events.length;
    const highRisk = events.filter(e => e.risk === 'high').length;
    const exports = events.filter(e => e.category === 'exports').length;
    const failedAuth = events.filter(e => 
      e.category === 'auth' && e.outcome === 'failed'
    ).length;
    
    setKpis({
      events24h,
      highRisk,
      exports,
      failedAuth
    });
  };

  const handleFiltersChange = (newFilters) => {
    console.log('Applying filters:', newFilters);
    setFilters(newFilters);
    
    let filtered = [...MOCK_EVENTS];
    
    if (newFilters.search && newFilters.search.trim() !== '') {
      const searchLower = newFilters.search.toLowerCase();
      filtered = filtered.filter(event =>
        event.actorName.toLowerCase().includes(searchLower) ||
        event.action.toLowerCase().includes(searchLower) ||
        event.target.toLowerCase().includes(searchLower) ||
        event.id.toLowerCase().includes(searchLower) ||
        event.location.toLowerCase().includes(searchLower)
      );
    }
    
    if (newFilters.category && newFilters.category !== 'all') {
      filtered = filtered.filter(event => event.category === newFilters.category);
    }
    
    if (newFilters.actionType && newFilters.actionType !== 'all') {
      filtered = filtered.filter(event => event.actionType === newFilters.actionType);
    }
    
    if (newFilters.actorRole && newFilters.actorRole !== 'all') {
      filtered = filtered.filter(event => event.actorRole === newFilters.actorRole);
    }
    
    if (newFilters.outcome && newFilters.outcome !== 'all') {
      filtered = filtered.filter(event => event.outcome === newFilters.outcome);
    }
    
    if (newFilters.risk && newFilters.risk !== 'all') {
      filtered = filtered.filter(event => event.risk === newFilters.risk);
    }
    
    setFilteredEvents(filtered);
    calculateKPIs(filtered);
    
    if (filtered.length > 0) {
      setSelectedEvent(filtered[0]);
    } else {
      setSelectedEvent(null);
    }
    
    console.log(`Filtered ${filtered.length} of ${MOCK_EVENTS.length} events`);
  };

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
  };

  return (
    <div className="page page--admin-audit-log">
      <div className="container container--wide">
        <AppHero 
          title="Registro de auditoría" 
          subtitle="Registra quién hizo qué, cuándo y desde dónde. Cada evento es inmutable y exportable."
        />

        <div className="callout audit-strip" role="note" aria-label="Audit actions">
          <div className="audit-strip__actions" aria-label="Actions">
            <button className="btn btn--fit" type="button">Exportar registro (CSV)</button>
            <button className="btn btn--secondary btn--fit" type="button">Exportar evidencia (PDF)</button>
            <button className="btn btn--secondary btn--fit" type="button">Refrescar</button>
          </div>
        </div>

        <section className="card audit-card" aria-label="Audit log content">
          <div className="card__header">
            <h2 className="card__title">Filtros</h2>
          </div>

          <div className="card__body">
            <AuditFilters onFiltersChange={handleFiltersChange} />
            <AuditKPIs kpis={kpis} />

            {filteredEvents.length === 0 && (
              <div className='card' style={{ 
                padding: '3rem', 
                textAlign: 'center'
              }}>
                <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                  No se encontraron eventos
                </p>
                <p style={{ fontSize: '0.9rem' }}>
                  Intente ajustar sus filtros o criterios de búsqueda
                </p>
              </div>
            )}

            {filteredEvents.length > 0 && (
              <div className="audit-grid" aria-label="Audit table and event details">
                <AuditTable 
                  events={filteredEvents}
                  onSelectEvent={handleSelectEvent}
                />
                <AuditDetails selectedEvent={selectedEvent} />
              </div>
            )}

            <RetentionPolicy />
          </div>
        </section>
      </div>
    </div>
  );
};

export default AuditLog;