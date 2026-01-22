import React from 'react';

const TrustedDevicesTable = ({ devices }) => {
    return (
        <div className="table-scroll" role="region" aria-label="Tabla de dispositivos de confianza">
            <table className="table" style={{ minWidth: '860px' }}>
                <thead>
                    <tr>
                        <th>Dispositivo</th>
                        <th>Usuario</th>
                        <th>Visto por última vez</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {devices.map((dev, idx) => (
                        <tr key={idx}>
                            <td>{dev.device}</td>
                            <td>{dev.user}</td>
                            <td>{dev.lastSeen}</td>
                            <td>{dev.status}</td>
                            <td>
                                <button className="chip" type="button">Revocar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TrustedDevicesTable;