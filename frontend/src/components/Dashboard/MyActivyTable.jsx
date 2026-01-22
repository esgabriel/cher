import Card from '../Common/Card';
import Pill from '../Common/PillActivity';

const ActivityTable = () => {
    const activities = [
        { time: 'Hoy 14:32', action: 'Exportar PDF', resource: 'Bienes', result: 'ok', ip: '189.203.***.12' },
        { time: 'Hoy 13:10', action: 'Búsqueda en Transacciones', resource: 'Sucursal / #16', result: 'ok', ip: '189.203.***.12' },
        { time: 'Hoy 12:44', action: 'Guardar búsqueda', resource: 'Transacciones', result: 'ok', ip: '189.203.***.12' },
        { time: 'Hoy 09:18', action: 'Exportar PDF', resource: 'Bienes', result: 'ok', ip: '189.203.***.12' },
        { time: 'Hoy 09:18', action: 'Búsqueda en Transacciones', resource: 'Sucursal / #17', result: 'ok', ip: '189.203.***.12' },
    ];

    return (
        <Card title="Actividad" className="dash-card">
            <div className="table-scroll" role="region" aria-label="Recent activity table">
                <table className="table dash-table">
                    <thead>
                        <tr>
                            <th>TIME</th>
                            <th>ACTION</th>
                            <th>resource</th>
                            <th>result</th>
                            <th>ip</th>
                        </tr>
                    </thead>
                    <tbody>
                        {activities.map((row, index) => (
                            <tr key={index}>
                                <td>{row.time}</td>
                                <td>{row.action}</td>
                                <td><Pill type="ok" label={row.resource} /></td>
                                <td>{row.result}</td>
                                <td><a className="link link--strong" href="#">{row.ip}</a></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default ActivityTable;