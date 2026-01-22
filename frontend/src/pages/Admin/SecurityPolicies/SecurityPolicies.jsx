import React, { useState, useEffect } from 'react';
import AppHero from '../../../components/Common/AppHero';
import Card from '../../../components/Common/Card';
import StatsRow from '../../../components/Common/StatsRow';
import PageActions from '../../../components/Common/PageActions';
import AuthAccessTab from '../../../components/Admin/SecurityPolicies/AuthAccessTab';
import DataHandlingTab from '../../../components/Admin/SecurityPolicies/DataHandlingTab';
import ValidationTab from '../../../components/Admin/SecurityPolicies/ValidationTab';
import AuditTab from '../../../components/Admin/SecurityPolicies/AuditTab';
import SessionTab from '../../../components/Admin/SecurityPolicies/SessionTab';
import PolicyChangelog from '../../../components/Admin/SecurityPolicies/PolicyChangelog';
import { POLICY_KPIS, RECENT_CHANGES } from '../../../data/securityPoliciesData';

const SecurityPolicies = () => {
    const [activeTab, setActiveTab] = useState('auth');

    useEffect(() => {
        document.title = 'Data Share – Security Policies';
        document.body.setAttribute('data-page', 'admin-security-policies');
        return () => document.body.removeAttribute('data-page');
    }, []);

    const renderTabContent = () => {
        switch (activeTab) {
            case 'auth': return <AuthAccessTab />;
            case 'data': return <DataHandlingTab />;
            case 'validation': return <ValidationTab />;
            case 'audit': return <AuditTab />;
            case 'session': return <SessionTab />;
            default: return <AuthAccessTab />;
        }
    };

    return (
        <div className="page page--adminSecurityPolicies">
            <div className="container container--wide">

                <AppHero
                    title="Políticas de seguridad"
                    subtitle="Configure las reglas de aplicación para el acceso, el manejo de datos y la auditabilidad."
                    innerClassName="policies-hero"
                />

                <div className="callout batches-strip" role="note" aria-label="Cumplimiento">
                    <PageActions>
                        <button className="btn btn--fit" type="button">Guardar cambios</button>
                        <button className="btn btn--secondary btn--fit" type="button">Restablecer</button>
                        <button className="btn btn--secondary btn--fit" type="button">Exportar política JSON</button>
                    </PageActions>
                    <div className="policies-hero__meta">Última actualización por Admin 01 · 2026-02-18 14:22 UTC</div>
                </div>

                <div className="callout policies-callout" role="note" aria-label="Aviso de auditoría">
                    <div className="callout__desc">Los cambios se registran en el registro de auditoría.</div>
                </div>

                { /* KPIs Section */}
                <section aria-label="Resumen de políticas">
                    <StatsRow
                        items={POLICY_KPIS}
                        wrapperClass="policies-kpis"
                    />
                </section>

                <section className="policies-grid" aria-label="Configuración de políticas y registro de cambios">
                    <Card className="policies-editor" title="Configuración de políticas">
                        <div className="card__header" style={{ paddingBottom: 0, marginBottom: '1rem' }}>
                            <div className="form-help">Utilice las secciones a continuación para revisar y ajustar los controles de las políticas.</div>
                        </div>

                        <div className="card__body">
                            <nav className="pol-tabs" aria-label="Secciones de políticas">
                                {[
                                    { id: 'auth', label: 'Autenticación y acceso' },
                                    { id: 'data', label: 'Manejo de datos y exportaciones' },
                                    { id: 'validation', label: 'Flujo de validación' },
                                    { id: 'audit', label: 'Auditoría y cumplimiento' },
                                    { id: 'session', label: 'Seguridad de sesión y dispositivos' },
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        className={`chip pol-tabs__tab ${activeTab === tab.id ? 'is-active' : ''}`}
                                        onClick={() => setActiveTab(tab.id)}
                                        type="button"
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>

                            {renderTabContent()}
                        </div>
                    </Card>

                    <PolicyChangelog changes={RECENT_CHANGES} />
                </section>
            </div>
        </div>
    );
};

export default SecurityPolicies;