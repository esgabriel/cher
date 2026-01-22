import React, { useEffect } from 'react';
import StatsRow from '../../../components/Common/StatsRow';
import DashboardHeader from '../../../components/Dashboard/DashboardHeader';
import QuickActions from '../../../components/Dashboard/QuickActions';
import ActivityTable from '../../../components/Dashboard/ActivityTable';
import ExportChart from '../../../components/Dashboard/ExportChart';
import SecurityAudit from '../../../components/Dashboard/SecurityAudit';
import SystemAlerts from '../../../components/Dashboard/SystemAlerts';
import SavedViews from '../../../components/Dashboard/SavedViews';


const Dashboard = () => {
    useEffect(() => {
        document.title = "Data Share - Dashboard";
        document.body.setAttribute('data-page', 'dashboard');
        return () => {
            document.body.removeAttribute('data-page');
        };
    }, []);

    const dashboardStats = [
        { label: 'Consultas guardadas', value: '3', color: 'kpi--blue' },
        { label: 'Bases de datos', value: '3', color: 'kpi--purple' },
        { label: 'Exportaciones (7d)', value: '18', color: 'kpi--green' },
        { label: 'Estado de acceso', value: 'Verificado', delta: 'OK', color: 'kpi--orange' }
    ];

    return (
        <div className='container container--wide'>
            <div className="dash-grid">
                <div className="dash-main">
                    <DashboardHeader />
                    <StatsRow items={dashboardStats} />
                    <QuickActions />
                    <ActivityTable />
                    <ExportChart />
                </div>
                <aside className="dash-side">
                    <SecurityAudit />
                    {/* <SystemAlerts /> */}
                    {/* <SavedViews /> */}
                </aside>
            </div>
        </div>
    );
};
export default Dashboard;