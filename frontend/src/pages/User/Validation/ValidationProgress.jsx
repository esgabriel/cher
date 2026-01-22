import React, { useState, useEffect } from 'react';

import { MOCK_STATES, TONE_MAP } from '../../../data/validationMock';
import DashboardCard from '../../../components/Dashboard/DashboardCard';
import AppHero from '../../../components/Common/AppHero'; 
import Callout from '../../../components/Common/Callout'; 
import ValidationToolbar from '../../../components/Validation/ValidationToolbar';
import CurrentStatus from '../../../components/Validation/CurrentStatus';
import Stepper from '../../../components/Common/Stepper';
import DocumentsList from '../../../components/Validation/DocumentsList';
import CaseDetails from '../../../components/Validation/CaseDetails';
import AuditTrailPreview from '../../../components/Validation/AuditTrailPreview';


const ValidationProgress = () => {
    const [currentStateKey, setCurrentStateKey] = useState('pending_start'); 
    const [stateData, setStateData] = useState(MOCK_STATES['pending_start']);

    useEffect(() => {
        document.title = "Data Share - Progreso de validación";
        document.body.setAttribute('data-page', 'validation-progress');
        return () => document.body.removeAttribute('data-page');
    }, []);

    useEffect(() => {
        setStateData(MOCK_STATES[currentStateKey]);
    }, [currentStateKey]);

    const badgeTone = stateData?.badge?.tone || 'neutral';
    const badgeClass = TONE_MAP[badgeTone];

    return (
        <div className="page">
            <div className="container container--wide">
                
                {/* Hero */}
                <AppHero 
                    title="Progreso de validación" 
                    subtitle="Verificamos tu identidad para habilitar Importar, Buscar y Exportar."
                >
                    <span id="heroBadge" className={`pill ${badgeClass}`}>
                        {stateData?.badge?.label || 'ESTADO'}
                    </span>
                    {stateData?.eta && (
                        <span id="heroEta" className="pill pill--muted">
                            Tiempo estimado: {stateData.eta}
                        </span>
                    )}
                </AppHero>

                {/* Toolbar */}
                <ValidationToolbar 
                    currentState={currentStateKey}
                    onStateChange={setCurrentStateKey}
                />

                {/* Main Grid */}
                <section className="v-grid">
                    
                    {/* Left Column */}
                    <div className="v-stack">
                        <CurrentStatus 
                            headline={stateData.headline}
                            message={stateData.message}
                            primaryLabel={stateData.primaryAction?.label}
                            secondaryLabel={stateData.secondaryAction?.label}
                        />

                        <DashboardCard title="Pasos">
                            <Stepper steps={stateData.stepper} />
                        </DashboardCard>

                        <DashboardCard title="Documentos">
                            <DocumentsList 
                                uploads={stateData.uploads} 
                                issues={stateData.issues} 
                            />
                        </DashboardCard>
                    </div>

                    {/* Right Column */}
                    <div className="v-stack">
                        <CaseDetails permissions={stateData.permissions} />
                        
                        <AuditTrailPreview />

                        <Callout 
                            extraClass="v-footnote"
                            title="Demo segura"
                            description="No subas documentos reales en demos."
                        />
                    </div>

                </section>
            </div>
        </div>
    );
};

export default ValidationProgress;