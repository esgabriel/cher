import { useState, useEffect } from 'react';
import AppHero from '../../components/Common/AppHero';
import ReportsFilters from '../../components/Reports/ReportsFilters';
import ReportsKPIs from '../../components/Reports/ReportsKPIs';
import ReportBuilder from '../../components/Reports/ReportBuilder';
import RecentReports from '../../components/Reports/RecentReports';
import ReportsHighlights from '../../components/Reports/ReportsHighlights';
import ReportsMobile from '../../components/Reports/ReportsMobile';


// Datos estáticos de reportes
const MOCK_REPORTS = [
  {
    id: 1,
    title: 'Rendimiento de validación: últimos 7 días',
    meta: 'Todos los conjuntos de datos · Listo · Hace 2m',
    status: 'listo',
    actions: ['vista', 'Descarga'],
    dataset: 'all',
    dateRange: 'last7days',
    actor: 'all',
    outcome: 'success'
  },
  {
    id: 2,
    title: 'Actividad exportadora — Conjunto de datos financieros',
    meta: 'Finanzas · Listo · hace 1 h',
    status: 'listo',
    actions: ['vista', 'Descarga'],
    dataset: 'finance',
    dateRange: 'last7days',
    actor: 'admin',
    outcome: 'success'
  },
  {
    id: 3,
    title: 'Anomalías de acceso: acciones del administrador',
    meta: 'Admin · En ejecución · Ahora mismo',
    status: 'running',
    actions: ['vista'],
    dataset: 'all',
    dateRange: 'today',
    actor: 'admin',
    outcome: 'success'
  },
  {
    id: 4,
    title: 'Resumen de cumplimiento trimestral',
    meta: 'Falló · Ayer',
    status: 'fallido',
    actions: ['view-details', 'retry'],
    dataset: 'all',
    dateRange: 'last30days',
    actor: 'all',
    outcome: 'fallido'
  },
  {
    id: 5,
    title: 'Conjunto de datos de RR. HH.: resumen semanal',
    meta: 'RR.HH. · Listo · hace 3 h',
    status: 'listo',
    actions: ['vista', 'Descarga'],
    dataset: 'hr',
    dateRange: 'last7days',
    actor: 'analyst',
    outcome: 'success'
  },
  {
    id: 6,
    title: 'Informe de rendimiento de ventas',
    meta: 'Ventas · Listo · Ayer',
    status: 'listo',
    actions: ['vista', 'Descarga'],
    dataset: 'sales',
    dateRange: 'last30days',
    actor: 'vistaer',
    outcome: 'success'
  },
  {
    id: 7,
    title: 'Análisis de tickets de soporte',
    meta: 'Soporte · Denegado · Hace 2 días',
    status: 'listo',
    actions: ['vista', 'Descarga'],
    dataset: 'support',
    dateRange: 'last7days',
    actor: 'viewer',
    outcome: 'denied'
  }
];

// Top actors completo
const MOCK_TOP_ACTORS = [
  { email: 'j.smith@corp.com', role: 'administrador', exports: 24, denied: 3, dataset: 'all' },
  { email: 'm.hernandez@corp.com', role: 'analista', exports: 18, denied: 1, dataset: 'finance' },
  { email: 'a.lee@corp.com', role: 'administrador', exports: 16, denied: 0, dataset: 'hr' },
  { email: 'c.khan@corp.com', role: 'espectador', exports: 11, denied: 2, dataset: 'sales' },
  { email: 'p.wilson@corp.com', role: 'analista', exports: 9, denied: 0, dataset: 'support' },
  { email: 's.brown@corp.com', role: 'espectador', exports: 7, denied: 1, dataset: 'finance' }
];

const Reports = () => {
  const [filters, setFilters] = useState({
    dateRange: 'last7days',
    dataset: 'all',
    actor: 'all',
    outcome: 'all'
  });
  const [kpis, setKpis] = useState(null);
  const [filteredReports, setFilteredReports] = useState(MOCK_REPORTS);
  const [filteredTopActors, setFilteredTopActors] = useState(MOCK_TOP_ACTORS);

  useEffect(() => {
    document.title = "Reports - Data Share";
    document.body.setAttribute('data-page', 'admin-reports');
    
    // Calcular KPIs iniciales
    calculateKPIs(MOCK_REPORTS, MOCK_TOP_ACTORS);
    
    return () => {
      document.body.removeAttribute('data-page');
    };
  }, []);

  // Calcular KPIs basados en los datos filtrados
  const calculateKPIs = (reports, actors) => {
    const totalExports = actors.reduce((sum, actor) => sum + actor.exports, 0);
    const totalDenied = actors.reduce((sum, actor) => sum + actor.denied, 0);
    
    setKpis({
      exports: totalExports,
      documentsViewed: totalExports * 18, // Simulado: ~18 views por export
      downloads: Math.floor(totalExports * 3.2), // Simulado: ~3.2 downloads por export
      deniedActions: totalDenied
    });
  };

  const handleFiltersChange = (newFilters) => {
    console.log('Applying filters:', newFilters);
    setFilters(newFilters);
    
    let filtered = [...MOCK_REPORTS];
    let filteredActors = [...MOCK_TOP_ACTORS];
    
    // Filtro de dataset
    if (newFilters.dataset !== 'all') {
      filtered = filtered.filter(report => report.dataset === newFilters.dataset);
      filteredActors = filteredActors.filter(actor => 
        actor.dataset === newFilters.dataset || actor.dataset === 'all'
      );
    }
    
    // Filtro de date range
    if (newFilters.dateRange !== 'all') {
      filtered = filtered.filter(report => report.dateRange === newFilters.dateRange);
    }
    
    // Filtro de actor/role
    if (newFilters.actor !== 'all') {
      filtered = filtered.filter(report => report.actor === newFilters.actor);
      filteredActors = filteredActors.filter(actor => actor.role === newFilters.actor);
    }
    
    // Filtro de outcome
    if (newFilters.outcome !== 'all') {
      filtered = filtered.filter(report => report.outcome === newFilters.outcome);
    }
    
    setFilteredReports(filtered);
    setFilteredTopActors(filteredActors.slice(0, 4)); // Solo top 4
    
    // Recalcular KPIs
    calculateKPIs(filtered, filteredActors);
    
    console.log(`Filtered ${filtered.length} of ${MOCK_REPORTS.length} reports`);
  };

  const handleGenerateReport = (config) => {
    console.log('Generating report:', config);
    alert(`Report generation started!\n\nType: ${config.reportType}\nFormat: ${config.format}\nYou'll be notified when ready.`);
  };

  return (
    <div className="page page--admin-reports">
      <div className="container container--wide">
        <AppHero 
          title="Reportes" 
          subtitle="Genere exportaciones listas para el cumplimiento con registros de auditoría completos."
        />

        {/* Desktop Layout */}
        <div className="reports-desktop" aria-label="Reports desktop layout">
          {/* Filters */}
          <ReportsFilters onFiltersChange={handleFiltersChange} />

          {/* KPIs */}
          <ReportsKPIs kpis={kpis} />

          {/* Mensaje si no hay resultados */}
          {filteredReports.length === 0 && (
            <div style={{ 
              padding: '2rem', 
              textAlign: 'center', 
              color: '#6b7280',
              background: '#f9fafb',
              borderRadius: '8px',
              margin: '1rem 0'
            }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                No reports found
              </p>
              <p style={{ fontSize: '0.9rem' }}>
                Try adjusting your filters
              </p>
            </div>
          )}

          {/* Main: Builder + Recent Reports */}
          {filteredReports.length > 0 && (
            <section className="reports-main" aria-label="Report builder and recent reports">
              <div className="reports-main__grid">
                <ReportBuilder onGenerate={handleGenerateReport} />
                <RecentReports reports={filteredReports} />
              </div>
            </section>
          )}

          {/* Highlights */}
          <ReportsHighlights topActors={filteredTopActors} />
        </div>

        {/* Mobile Layout */}
        <ReportsMobile reports={filteredReports.slice(0, 3)} />
      </div>
    </div>
  );
};

export default Reports;