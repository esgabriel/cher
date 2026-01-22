import React, { useEffect } from 'react';

import AppHero from '../../../components/Common/AppHero';
import StatsRow from '../../../components/Common/StatsRow';
import ValidationQueue from '../../../components/Admin/Dashboard/ValidationQueue';
import SystemStack from '../../../components/Admin/Dashboard/SystemStack';
import ActivitySection from '../../../components/Admin/Dashboard/ActivitySection';
import DataAccessSection from '../../../components/Admin/Dashboard/DataAccessSection';
import { ADMIN_KPIS } from '../../../data/adminOverviewData';

const Dashboard = () => {
    
    useEffect(() => {
        document.title = "Data Share - Dashboard Admin";
        document.body.setAttribute('data-page', 'admin-overview'); 
        return () => document.body.removeAttribute('data-page');
    }, []);

    return (
        <div className="page page--admin-overview">
            <div className="container container--wide">
                
                {/* Hero Section */}
                <AppHero 
                    title="Visión General Admin" 
                    subtitle="Monitorea validaciones, postura de seguridad y actividad del sistema en un solo lugar."
                >
                    <div className="adminov-hero__meta">
                        <div className="adminov-hero__actions" aria-label="Acciones primarias">
                            <button className="btn btn--fit" type="button">Revisar validaciones</button>
                            <button className="btn btn--secondary btn--fit" type="button">Generar reporte</button>
                            <button className="btn btn--secondary btn--fit" type="button">Actualizar</button>
                        </div>
                    </div>
                </AppHero>

                {/* Metrics Section */}
                <section className="adminov-section" aria-label="Métricas clave">
                    <div className="adminov-sectionhead">
                        <h2 className="adminov-h2">Métricas clave</h2>
                        <div className="adminov-subtle">Haz clic en una tarjeta para ver detalles.</div>
                    </div>
                    
                    <StatsRow items={ADMIN_KPIS} wrapperClass="adminov-kpis" />
                </section>

                {/* Work Queue & System */}
                <section className="adminov-grid2" aria-label="Cola de trabajo y sistema">
                    <ValidationQueue />
                    <SystemStack />
                </section>

                <ActivitySection />
                <DataAccessSection />

            </div>
        </div>
    );
};

export default Dashboard;