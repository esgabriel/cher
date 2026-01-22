import React from 'react';

const TemplatesTable = ({ templates }) => {
    return (
        <div className="table-scroll" role="region" aria-label="Tabla de plantillas aprobadas">
            <table className="table" style={{ minWidth: '860px' }}>
                <thead>
                    <tr>
                        <th>Plantilla</th>
                        <th>Tipo</th>
                        <th>Estado</th>
                        <th>Rol del propietario</th>
                        <th>Última actualización</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {templates.map((tpl, idx) => (
                        <tr key={idx}>
                            <td>{tpl.name}</td>
                            <td>{tpl.type}</td>
                            <td>{tpl.status}</td>
                            <td>{tpl.owner}</td>
                            <td>{tpl.updated}</td>
                            <td>
                                <button className="chip" type="button">Ver</button>
                                <button
                                    className="chip"
                                    type="button"
                                    style={{ marginLeft: '0.5rem' }}
                                >
                                    Deshabilitar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TemplatesTable;