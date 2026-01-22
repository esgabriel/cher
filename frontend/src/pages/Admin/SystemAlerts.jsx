import { useState, useEffect } from 'react';
import AppHero from '../../components/Common/AppHero'; 
import AlertsKPIs from '../../components/SystemAlerts/AlertsKPIs';
import AlertsFilters from '../../components/SystemAlerts/AlertsFilters';
import AlertsTable from '../../components/SystemAlerts/AlertsTable';
import AlertDetail from '../../components/SystemAlerts/AlertDetail';
import AlertingRules from '../../components/SystemAlerts/AlertingRules';
import NotificationLog from '../../components/SystemAlerts/NotificationLog';



const SystemAlerts = () => {
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    severity: 'All',
    category: 'All',
    status: 'Open',
    timeRange: 'Last 24h',
    showOnlyMine: false
  });

  useEffect(() => {
    document.title = "Admin - Data Share";
    document.body.setAttribute('data-page', 'admin-system-alerts');
    
    return () => {
      document.body.removeAttribute('data-page');
    };
  }, []);

  // Datos de ejemplo para las alertas
  const alerts = [
    {
      id: 'AL-20491',
      title: 'Atraso en la cola de exportaciones',
      severity: 'Crítico',
      severityColor: 'error',
      status: 'Abierto',
      statusColor: 'info',
      service: 'Exportaciones',
      owner: 'On-call',
      triggered: 'hace 6m',
      started: '2025-12-21 09:14 UTC',
      lastSeen: 'Hace 2 minutos',
      description: 'Los trabajos de exportación se retrasan más allá del límite del SLA. Los usuarios podrían experimentar entregas más lentas o tiempos de espera agotados.',
      impact: {
        users: 'Estimado 34%',
        slaRisk: 'High',
        regions: 'US, CA',
        feature: 'Export PDF / Export CSV'
      },
      Signals: {
        'Queue depth': '18,204',
        'Worker capacity': '62%',
        'Error rate': '3.1%',
        'p95 export duration': '4m 40s'
      }
    },
    {
      id: 'AL-20490',
      title: 'Se detectaron múltiples intentos fallidos de inicio de sesión',
      severity: 'Alto',
      severityColor: 'warn',
      status: 'Acknowledged',
      statusColor: 'ok',
      service: 'autenticación',
      owner: 'Seguridad',
      triggered: 'Hace 18m',
      started: '2025-12-21 09:02 UTC',
      lastSeen: '5 min ago',
      description: 'Unusual pattern of failed login attempts detected from multiple IP addresses.',
      impact: {
        users: 'Estimated 12%',
        slaRisk: 'Medium',
        regions: 'Global',
        feature: 'Authentication'
      },
      signals: {
        'Failed attempts': '247',
        'Unique IPs': '18',
        'Success rate': '91.2%',
        'Avg response time': '320ms'
      }
    },
    {
      id: 'AL-20489',
      title: 'Rendimiento de importación degradado',
      severity: 'Alto',
      severityColor: 'warn',
      status: 'Abierto',
      statusColor: 'info',
      service: 'Importaciones',
      owner: 'Ops',
      triggered: 'Hace 31m',
      started: '2025-12-21 08:49 UTC',
      lastSeen: '1 min ago',
      description: 'Import processing speed has dropped below acceptable thresholds.',
      impact: {
        users: 'Estimated 21%',
        slaRisk: 'High',
        regions: 'EU, APAC',
        feature: 'Data Import'
      },
      signals: {
        'Throughput': '1,204 ops/s',
        'Queue size': '8,901',
        'Error rate': '1.8%',
        'Processing time': '2m 15s'
      }
    },
    {
      id: 'AL-20488',
      title: 'Picos de acceso al conjunto de datos (anomalía)',
      severity: 'Medio',
      severityColor: 'info',
      status: 'Abierto',
      statusColor: 'info',
      service: 'Conjuntos de datos',
      owner: 'Seguridad',
      triggered: 'Hace 1h',
      started: '2025-12-21 08:20 UTC',
      lastSeen: '10 min ago',
      description: 'Unusual spike in dataset access patterns detected, potential anomaly.',
      impact: {
        users: 'Estimated 8%',
        slaRisk: 'Low',
        regions: 'US',
        feature: 'Dataset Access'
      },
      signals: {
        'Access count': '4,512',
        'Anomaly score': '7.2',
        'Unique users': '34',
        'Peak rate': '180/min'
      }
    },
    {
      id: 'AL-20487',
      title: 'Reintentos de webhook elevados',
      severity: 'Low',
      severityColor: 'neutral',
      status: 'Muted',
      statusColor: 'neutral',
      service: 'Integraciones',
      owner: 'Ops',
      triggered: 'Hace 3h',
      started: '2025-12-21 06:20 UTC',
      lastSeen: '45 min ago',
      description: 'Webhook delivery retry rate is higher than normal baseline.',
      impact: {
        users: 'Estimated 3%',
        slaRisk: 'Low',
        regions: 'Global',
        feature: 'Webhooks'
      },
      signals: {
        'Retry rate': '4.2%',
        'Failed webhooks': '128',
        'Avg retry time': '45s',
        'Success rate': '95.8%'
      }
    }
  ];

  // KPIs data
  const kpisData = {
    openAlerts: {
      total: 7,
      critical: 2,
      high: 3,
      medium: 2
    },
    incidents24h: {
      total: 3,
      ongoing: 1,
      resolved: 2
    },
    lastNotification: {
      time: '2m',
      channels: 'Email + Slack'
    },
    avgAckTime: {
      time: '4m 12s',
      period: 'Last 7 days'
    }
  };

  // Handlers
  const handleAlertSelect = (alert) => {
    setSelectedAlert(alert);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleRefresh = () => {
    console.log('Refreshing alerts...');
    // Aquí implementarías la lógica de refresh
  };

  const handleAcknowledgeSelected = () => {
    console.log('Acknowledging selected alerts...');
    // Aquí implementarías la lógica de acknowledgment
  };

  const handleCreateRule = () => {
    console.log('Creating new rule...');
    // Aquí implementarías la lógica para crear regla
  };

  // Seleccionar automáticamente la primera alerta al montar
  useEffect(() => {
    if (alerts.length > 0 && !selectedAlert) {
      setSelectedAlert(alerts[0]);
    }
  }, []);

  return (
    <div className="page page--admin-system-alerts">
      <div className="container container--wide">
        <AppHero 
          title="Alertas del sistema" 
          subtitle="Monitorear incidentes de la plataforma, advertencias de seguridad y eventos operativos en tiempo real"
        />

        <div className="callout audit-strip" role="note" aria-label="Audit actions">
          <div className="audit-strip__actions" aria-label="Actions">
            <button 
              className="btn btn--fit" 
              type="button"
              onClick={handleAcknowledgeSelected}
            >
              Reconocer seleccionado
            </button>
            <button 
              className="btn btn--secondary btn--fit" 
              type="button"
              onClick={handleRefresh}
            >
              Refrescar
            </button>
            <button 
              className="btn btn--secondary btn--fit" 
              type="button"
              onClick={handleCreateRule}
            >
              Crear regla
            </button>
          </div>
        </div>

        {/* KPIs Section */}
        <AlertsKPIs data={kpisData} />

        {/* Filters Section */}
        <AlertsFilters 
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        {/* Main Layout: Table + Details */}
        <section className="alerts-grid" aria-label="Alerts table and details">
          <AlertsTable 
            alerts={alerts}
            onAlertSelect={handleAlertSelect}
            selectedAlert={selectedAlert}
          />
          
          <AlertDetail alert={selectedAlert} />
        </section>

        {/* Secondary: Alerting rules + Notification log */}
        <section className="alerts-bottom" aria-label="Rules and notification log">
          <AlertingRules />
          <NotificationLog />
        </section>
      </div>
    </div>
  );
};

export default SystemAlerts;