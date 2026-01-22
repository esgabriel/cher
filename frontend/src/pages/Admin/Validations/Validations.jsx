import React, { useEffect } from 'react';

// Common Components
import AppHero from '../../../components/Common/AppHero';
import StatsRow from '../../../components/Common/StatsRow';
import PageActions from '../../../components/Common/PageActions';

// Local Components
import ValidationsFilters from '../../../components/Admin/Validations/ValidationsFilters';
import ValidationQueueList from '../../../components/Admin/Validations/ValidationQueueList';
import ValidationDetail from '../../../components/Admin/Validations/ValidationDetail';

// Data
import { VALIDATION_KPIS, MOCK_QUEUE } from '../../../data/validationsData';

const Validations = () => {

    useEffect(() => {
        document.title = "Validaciones - Data Share";
        document.body.setAttribute('data-page', 'admin-validations');
        return () => document.body.removeAttribute('data-page');
    }, []);

    const handleSelectCase = (item) => {
        console.log("Seleccionado:", item.id);
    };

    return (
        <div className="page page--admin-validations">
            <div className="container container--wide">
                <AppHero
                    title="Validaciones de administrador"
                    subtitle="Revisa envíos de identidad, solicita información faltante y aprueba o rechaza verificaciones."
                    innerClassName="av-hero"
                />

                {/* Compliance & Actions */}
                <div className="callout batches-strip" role="note" aria-label="Cumplimiento">
                    <PageActions>
                        <button 
                            className="btn btn--fit" 
                            type="button" 
                            disabled 
                            aria-disabled="true" 
                            title="Selecciona una solicitud para abrir"
                        >
                            Abrir caso
                        </button>
                        <button className="btn btn--secondary btn--fit" type="button">Exportar reporte</button>
                        <button className="btn btn--secondary btn--fit" type="button">Actualizar</button>
                    </PageActions>
                </div>

                {/* Stats Row */}
                <StatsRow items={VALIDATION_KPIS} wrapperClass="av-kpis" />

                {/* Filters */}
                <ValidationsFilters />

                <div className="av-layout">
                    {/* Queue List */}
                    <ValidationQueueList 
                        items={MOCK_QUEUE} 
                        onSelect={handleSelectCase}
                    />

                    {/* Validation Detail */}
                    <ValidationDetail />
                </div>

            </div>
        </div>
    );
};

export default Validations;