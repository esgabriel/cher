import React, { useEffect } from 'react';

import AppHero from '../../../components/Common/AppHero';
import StatsRow from '../../../components/Common/StatsRow';
import ExportFilters from '../../../components/Exports/ExportFilters';
import ExportTable from '../../../components/Exports/ExportTable';
import ExportDetails from '../../../components/Exports/ExportDetails';

const Exports = () => {
    
    useEffect(() => {
        document.title = "Data Share - Exports";
        document.body.setAttribute('data-page', 'exports'); 
        return () => document.body.removeAttribute('data-page');
    }, []);

    const exportStats = [
        { label: 'Exportaciones totales', value: 28 },
        { label: 'Listas', value: 21 },
        { label: 'Generando', value: 2 },
        { label: 'Fallidas', value: 3 },
        { label: 'Expiran pronto', value: 2 },
    ];

    return (
        <div className="page page--exports">
            <div className="container container--wide">
                
                <AppHero 
                    title="Compartir Datos" 
                    subtitle="Revisa, descarga y comparte tus resultados generados."
                >
                </AppHero>

                <div className="callout batches-strip" style={{marginBottom:'20px'}}>
                    <div className="exports-hero__actions">
                        <button className="btn exports-btn">Nueva exportación</button>
                        <button className="btn btn--secondary exports-btn">Actualizar</button>
                    </div>
                </div>

                <ExportFilters />

                <StatsRow 
                    items={exportStats} 
                    wrapperClass="exports-kpis" 
                    defaultColor="kpi--blue" 
                />

                <section className="exports-grid">
                    <ExportTable />
                    <ExportDetails />
                </section>

            </div>
        </div>
    );
};

export default Exports;