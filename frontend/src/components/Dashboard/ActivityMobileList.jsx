import React from 'react';

const ActivityMobileList = ({ activities: propActivities, filters }) => {
    const defaultActivities = [
        {
            id: 1,
            title: 'Exportar CSV',
            resource: 'Lote #1029',
            time: '10:04 a. m.',
            status: 'ok',
            icon: 'check'
        },
        {
            id: 2,
            title: 'Ver registro',
            resource: 'Empresas / #16',
            time: '09:58 a. m.',
            status: 'ok',
            icon: 'check'
        },
        {
            id: 3,
            title: 'Ejecutar extracción',
            resource: 'Conjunto de reglas A',
            time: '09:44 a. m.',
            status: 'ok',
            icon: 'check'
        },
        {
            id: 4,
            title: 'Inicio de sesión fallido',
            resource: 'Portal seguro',
            time: 'Ayer',
            status: 'error',
            icon: 'warn'
        }
    ];

    const activities = propActivities || defaultActivities;

    // filtros activos para mostrar chips
    const getActiveFiltersLabel = () => {
        if (!filters) return 'Last 7 days';
        
        if (filters.fromDate && filters.toDate) {
            return `${filters.fromDate} - ${filters.toDate}`;
        }
        return 'Últimos 7 dias';
    };

    const getActionTypeLabel = () => {
        // Validación completa
        if (!filters || !filters.actionType || filters.actionType === 'all') {
            return 'Todas las Acciones';
        }
        // Capitalizar primera letra
        return filters.actionType.charAt(0).toUpperCase() + filters.actionType.slice(1);
    };

    return (
        <section className="myact-mobile" aria-label="My Activity mobile list">
            {/* Quick Filters Chips */}
            <div className="myact-mobileChips" aria-label="Mobile quick filters">
                <span className="pill pill--muted">{getActiveFiltersLabel()}</span>
                <span className="pill pill--muted">{getActionTypeLabel()}</span>
            </div>

            {/* Activity List */}
            <ul className="audit-list" aria-label="Activity list">
                {activities.map((activity) => (
                    <li key={activity.id} className="audit-item">
                        {/* Icon indicator */}
                        <span 
                            className={`alert__${activity.icon}`} 
                            aria-hidden="true"
                        ></span>

                        {/* Activity content */}
                        <div className="myact-item">
                            <div className="myact-item__left">
                                <div className="audit-item__title">
                                    {activity.title}
                                </div>
                                <div 
                                    className="audit-item__meta"
                                    dangerouslySetInnerHTML={{
                                        __html: `${activity.resource.replace(/#(\d+)/g, '<code>#$1</code>')} · ${activity.time}`
                                    }}
                                />
                            </div>

                            {/* Status pill */}
                            <span className={`pill pill--${activity.status}`}>
                                {activity.status === 'ok' ? 'OK' : 'FAIL'}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default ActivityMobileList;