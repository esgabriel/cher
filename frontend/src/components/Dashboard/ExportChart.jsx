import React from 'react';
import Card from '../Common/Card';

const ExportChart = () => {
    const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

    return (
        <Card title="Exportaciones (últimos 7 días)" className="dash-card">
            <div className="dash-bars" role="img" aria-label="Gráfico de barras de exportaciones por día">
                {days.map((day, index) => (
                    <div key={day} className={`dash-bar dash-bar--${index + 1}`}>
                        <span className="dash-bar__label">{day}</span>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default ExportChart;