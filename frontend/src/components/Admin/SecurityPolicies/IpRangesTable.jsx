import React from 'react';

const IpRangesTable = ({ ipRanges }) => {
    return (
        <div className="table-scroll" role="region" aria-label="Tabla de rangos de IP aprobados">
            <table className="table" style={{ minWidth: '860px' }}>
                <thead>
                    <tr>
                        <th>Etiqueta</th>
                        <th>Rango CIDR</th>
                        <th>Agregado por</th>
                        <th>Agregado el</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {ipRanges.map((ip, index) => (
                        <tr key={index}>
                            <td>{ip.label}</td>
                            <td><code>{ip.cidr}</code></td>
                            <td>{ip.addedBy}</td>
                            <td>{ip.date}</td>
                            <td>
                                <button className="chip" type="button">Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default IpRangesTable;