import React from 'react';
import DashboardCard from './DashboardCard';

const SavedViews = () => {
    const views = [
        'Alto valor (últimos 30d)',
        'Sin dirección',
        'Duplicados por correo'
    ];

    return (
        <DashboardCard title="Vistas guardadas" extraClass="dash-sideCard">
            <div className="dash-list">
                {views.map((view, index) => (
                    <div key={index} className="dash-listRow dash-listRow--link">
                        <div className="dash-listTitle">{view}</div>
                        <a className="link link--strong" href="#">Abrir</a>
                    </div>
                ))}
            </div>
        </DashboardCard>
    );
};

export default SavedViews;