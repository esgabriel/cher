import { useState } from 'react';

const ReportBuilder = ({ onGenerate }) => {
  const [config, setConfig] = useState({
    reportType: 'validation',
    format: 'pdf-csv',
    groupBy: 'day',
    delivery: 'download',
    piiHandling: 'masked'
  });

  const handleChange = (key, value) => {
    setConfig({ ...config, [key]: value });
  };

  const handleGenerate = () => {
    console.log('Generating report with config:', config);
    onGenerate?.(config);
  };

  const handleSchedule = () => {
    console.log('Scheduling report with config:', config);
  };

  return (
    <div className="card reports-builder" aria-label="Report builder">
      <div className="card__header">
        <h2 className="card__title">Generador de informesr</h2>
        <div className="reports-helper">Construya una vez, exporte de forma segura.</div>
      </div>

      <div className="card__body">
        <div className="reports-form">
          <div className="reports-field">
            <label className="label" htmlFor="rType">Tipo de informe</label>
            <select 
              id="rType" 
              className="input input--sm"
              value={config.reportType}
              onChange={(e) => handleChange('reportType', e.target.value)}
            >
              <option value="validation">Rendimiento de validación</option>
              <option value="export">Actividad exportadora</option>
              <option value="anomalies">Anomalías de acceso</option>
              <option value="compliance">Resumen de cumplimiento trimestral</option>
            </select>
          </div>

          <div className="reports-field">
            <label className="label" htmlFor="rFormat">Formato</label>
            <select 
              id="rFormat" 
              className="input input--sm"
              value={config.format}
              onChange={(e) => handleChange('format', e.target.value)}
            >
              <option value="pdf">PDF</option>
              <option value="csv">CSV</option>
              <option value="pdf-csv">PDF + CSV</option>
            </select>
          </div>

          <div className="reports-field">
            <label className="label" htmlFor="rGroup">Agrupar por</label>
            <select 
              id="rGroup" 
              className="input input--sm"
              value={config.groupBy}
              onChange={(e) => handleChange('groupBy', e.target.value)}
            >
              <option value="hour">Hora</option>
              <option value="day">Dia</option>
              <option value="week">Semana</option>
              <option value="month">Mes</option>
            </select>
          </div>

          <div className="reports-field">
            <label className="label" htmlFor="rDelivery">Entrega</label>
            <select 
              id="rDelivery" 
              className="input input--sm"
              value={config.delivery}
              onChange={(e) => handleChange('delivery', e.target.value)}
            >
              <option value="download">Descarga</option>
              <option value="email">Correo</option>
              <option value="sftp">SFTP</option>
            </select>
          </div>

          <div className="reports-field reports-field--full">
            <div className="label">Manejo de IIP</div>
            <div className="reports-pii">
              <label className="check">
                <input 
                  className="check__input" 
                  type="radio" 
                  name="piiHandling" 
                  checked={config.piiHandling === 'masked'}
                  onChange={() => handleChange('piiHandling', 'masked')}
                />
                <span className="check__text">Masked</span>
              </label>
              <label className="check">
                <input 
                  className="check__input" 
                  type="radio" 
                  name="piiHandling"
                  checked={config.piiHandling === 'include'}
                  onChange={() => handleChange('piiHandling', 'include')}
                />
                <span className="check__text">Include (admin)</span>
              </label>
            </div>
            <div className="form-help">
              Todos los informes generados se registran con una política de hash y retención.
            </div>
          </div>
        </div>

        <div className="reports-builder__actions" aria-label="Builder actions">
          <button 
            className="btn btn--secondary btn--fit" 
            type="button"
            onClick={handleSchedule}
          >
            Cronograma
          </button>
          <button 
            className="btn btn--fit" 
            type="button"
            onClick={handleGenerate}
          >
            Generar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportBuilder;