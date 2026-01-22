import React from 'react';
import Card from '../Common/Card';
import Pill from '../Common/Pill';

const ActivityTable = () => {
    const activities = [
        { time: 'Hoy 14:32', action: 'Exportar', result: 'ÉXITO', source: 'Web', details: 'Ver detalle' },
        { time: 'Hoy 13:10', action: 'Búsqueda en Bienes', result: 'ÉXITO', source: 'Web', details: 'Ver resultados' },
        { time: 'Hoy 12:44', action: 'Inicio de sesión', result: 'ÉXITO', source: 'Web', details: 'Ver detalles' },
    ];

    return (
        <Card title="Actividad reciente" className="dash-card">
            <div className="table-scroll" role="region" aria-label="Tabla de actividad reciente">
                <table className="table dash-table">
                    <thead>
                        <tr>
                            <th>HORA</th>
                            <th>ACCIÓN</th>
                            <th>RESULTADO</th>
                            <th>ORIGEN</th>
                            <th>DETALLES</th>
                        </tr>
                    </thead>
                    <tbody>
                        {activities.map((row, index) => (
                            <tr key={index}>
                                <td>{row.time}</td>
                                <td>{row.action}</td>
                                <td><Pill type="ok" label={row.result} /></td>
                                <td>{row.source}</td>
                                <td><a className="link link--strong" href="#">{row.details}</a></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default ActivityTable;