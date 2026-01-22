import React, { useState } from 'react';

const NewDatasetConfig = ({ columns, onSubmit, onCancel, loading }) => {
    const [datasetName, setDatasetName] = useState('');
    const [primaryKey, setPrimaryKey] = useState(columns[0] || '');
    const [columnMapping, setColumnMapping] = useState(
        columns.map(col => ({
            originalName: col,
            mappedName: col
        }))
    );

    const handleMappedNameChange = (index, newName) => {
        const updated = [...columnMapping];
        updated[index].mappedName = newName;
        setColumnMapping(updated);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!datasetName.trim()) {
            alert('Por favor ingresa un nombre para el dataset');
            return;
        }

        if (!primaryKey) {
            alert('Por favor selecciona una columna como llave primaria');
            return;
        }

        const duplicates = columnMapping
            .map(m => m.mappedName)
            .filter((name, index, arr) => arr.indexOf(name) !== index);

        if (duplicates.length > 0) {
            alert('Los nombres de columnas no pueden repetirse');
            return;
        }

        onSubmit({
            datasetName,
            primaryKey,
            columnMapping
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '2rem' }}>
                <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={onCancel}
                    style={{ marginBottom: '1rem' }}
                >
                    ← Volver
                </button>

                <h2 className="card__title">Configuración de nuevo dataset</h2>
                <p style={{ opacity: 0.7, marginTop: '0.5rem' }}>
                    Define el nombre del dataset y configura el mapeo de columnas
                </p>
            </div>

            {/* Nombre del dataset */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label" htmlFor="dataset-name">
                    Nombre del dataset *
                </label>
                <input
                    id="dataset-name"
                    type="text"
                    className="form-input"
                    placeholder="Ej: Clientes 2024"
                    value={datasetName}
                    onChange={(e) => setDatasetName(e.target.value)}
                    required
                />
            </div>

            {/* Llave primaria */}
            <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label className="form-label" htmlFor="primary-key">
                    Columna llave primaria *
                </label>
                <select
                    id="primary-key"
                    className="form-input"
                    value={primaryKey}
                    onChange={(e) => setPrimaryKey(e.target.value)}
                    required
                >
                    {columns.map(col => (
                        <option key={col} value={col}>{col}</option>
                    ))}
                </select>
                <small style={{ display: 'block', marginTop: '0.5rem', opacity: 0.7 }}>
                    Esta columna identificará de forma única cada registro
                </small>
            </div>

            {/* Mapeo de columnas */}
            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>
                    Mapeo de columnas
                </h3>
                <p style={{ opacity: 0.7, marginBottom: '1rem', fontSize: '0.875rem' }}>
                    Personaliza los nombres con los que se guardarán las columnas en la base de datos
                </p>

                <div className="table-scroll">
                    <table className="table">
                        <thead>
                        <tr>
                            <th style={{ width: '40%' }}>Columna original</th>
                            <th style={{ width: '40%' }}>Nombre en BD</th>
                            <th style={{ width: '20%', textAlign: 'center' }}>Llave primaria</th>
                        </tr>
                        </thead>
                        <tbody>
                        {columnMapping.map((mapping, index) => (
                            <tr key={mapping.originalName}>
                                <td>
                                    <strong>{mapping.originalName}</strong>
                                </td>
                                <td>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={mapping.mappedName}
                                        onChange={(e) => handleMappedNameChange(index, e.target.value)}
                                        placeholder="Nombre en BD"
                                    />
                                </td>
                                <td style={{ textAlign: 'center' }}>
                                    {primaryKey === mapping.originalName && (
                                        <span className="chip chip--success">
                                                Llave primaria
                                            </span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Acciones */}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    className="btn btn--primary"
                    disabled={loading}
                >
                    {loading ? 'Creando...' : 'Crear dataset'}
                </button>
            </div>
        </form>
    );
};

export default NewDatasetConfig;