import { useState, useEffect } from 'react';
import AppHero from '../../../components/Common/AppHero.jsx';
import BatchesStrip from '../../../components/Common/BatchesStrip.jsx';
import ActivityTable from '../../../components/Dashboard/MyActivyTable.jsx';
import ActivityFilters from '../../../components/Common/ActivityFilters.jsx';
import ActivityKPIs from '../../../components/Common/ActivityKPIs.jsx';
import EventDetails from '../../../components/Dashboard/EventDetails.jsx';
import ActivityMobileList from '../../../components/Dashboard/ActivityMobileList';


const MyActivity = () => {
    const [filters, setFilters] = useState({
        actSearch: '',
        actType: 'all',
        fromDate: '',
        toDate: '',
        onlyFailed: false
    });

    useEffect(() => {
        document.title = "My Activity - Data Share";
        document.body.setAttribute('data-page', 'my-activity');
        return () => document.body.removeAttribute('data-page');
    }, []);

    // Función recibe clave y valor
    const handleFiltersChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
    };

    return (
        <div className="page page--my-activity">
            <div className="container container--wide">
                <AppHero 
                    title="Mi Actividad" 
                    subtitle="Revise su registro de auditoría personal y exporte su historial cuando sea necesario."
                >
                   
                </AppHero>

                <BatchesStrip title="Refrescar" subtitle="Exportar CSV" />

                <ActivityFilters onFilterChange={handleFiltersChange} />

                <ActivityKPIs />

                <section className="myact-grid">
                    <div className="dash-main">
                        <ActivityTable filters={filters} />
                    </div>
                    <aside className="dash-side">
                        <EventDetails />
                    </aside>
                </section>

                <ActivityMobileList filters={filters} />
            </div>
        </div>
    );
};

export default MyActivity;