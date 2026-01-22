import React from 'react';

const DataTable = ({ data, columns, selectedColumns, onColumnToggle, mode }) => {
    // Función para formatear valores y manejar tipos especiales
    const formatCellValue = (value) => {
        if (value === null || value === undefined || value === '') {
            return '—';
        }

        // Si es una fecha (Date object)
        if (value instanceof Date) {
            return value.toLocaleString('es-MX', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
        }

        // Si es un objeto, convertir a JSON string
        if (typeof value === 'object') {
            return JSON.stringify(value);
        }

        // Convertir cualquier otro tipo a string
        return String(value);
    };

    return (
        <div className="xls-visor__table">
            <div className="table-scroll" role="region" aria-label="Imported data table">
                <table className="table">
                    <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={col}>
                                <label className="colpick">
                                    {mode === 'columns' && (
                                        <input
                                            className="table-check table-check--sm"
                                            type="checkbox"
                                            aria-label={`Select column ${col}`}
                                            checked={selectedColumns.includes(col)}
                                            onChange={() => onColumnToggle(col)}
                                        />
                                    )}
                                    {mode === 'all' && (
                                        <input
                                            className="table-check table-check--sm"
                                            type="checkbox"
                                            aria-label={`Column ${col} selected`}
                                            checked={true}
                                            disabled={true}
                                            style={{ opacity: 0.6, cursor: 'not-allowed' }}
                                        />
                                    )}
                                    <span>{col}</span>
                                </label>
                            </th>
                        ))}
                    </tr>
                    </thead>

                    <tbody>
                    {data.map((row, idx) => (
                        <tr key={idx}>
                            {columns.map((col) => (
                                <td
                                    key={col}
                                    className={selectedColumns.includes(col) ? 'selected-column' : ''}
                                >
                                    {formatCellValue(row[col])}
                                </td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DataTable;