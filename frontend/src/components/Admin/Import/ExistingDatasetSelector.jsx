import React, { useState, useEffect } from 'react';

const ExistingDatasetSelector = ({
                                     columns,
                                     datasets,
                                     loading,
                                     selectedDataset,
                                     onDatasetSelect,
                                     onSubmit,
                                     onCancel
                                 }) => {
    const [primaryKey, setPrimaryKey] = useState(columns[0] || '');
    const [columnMapping, setColumnMapping] = useState([]);
    const [showMapping, setShowMapping] = useState(false);

    useEffect(() => {
        if (selectedDataset) {
            // Inicializar mapeo con las columnas existentes del dataset
            const existingFields = selectedDataset.fields_to_preview || [];
            const mapping = columns.map(col => {
                // Intentar encontrar coincidencia exacta
                const exactMatch = existingFields.find(field =>
                    field.toLowerCase() === col.toLowerCase()
                );

                return {
                    originalName: col,
                    mappedName: exactMatch || col,
                    isNew: !exactMatch
                };
            });

            setColumnMapping(mapping);
            setShowMapping(true);
        } else {
            setShowMapping(false);
        }
    }, [selectedDataset, columns]);

    const handleMappedNameChange = (index, newName) => {
        const updated = [...columnMapping];
        updated[index].mappedName = newName;
        updated[index].isNew = !(selectedDataset.fields_to_preview || []).includes(newName);
        setColumnMapping(updated);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!selectedDataset) {
            alert('Por favor selecciona un dataset');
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
            datasetId: selectedDataset.id,
            primaryKey,
            columnMapping
        });
    };

    const newFieldsCount = columnMapping.filter(m => m.isNew).length;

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

                <h2 className="card__title">Seleccionar dataset existente</h2>
                <p style={{ opacity: 0.7, marginTop: '0.5rem' }}>
                    Elige un dataset para actualizar o agregar nuevos registros
                </p>
            </div>

            {/* Selector de dataset */}
            <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label className="form-label" htmlFor="dataset-select">
                    Dataset *
                </label>

                {loading ? (
                    <div className="callout callout--muted">
                        Cargando datasets...
                    </div>
                ) : datasets.length === 0 ? (
                    <div className="callout callout--warning">
                        No tienes datasets disponibles. Crea uno nuevo primero.
                    </div>
                ) : (
                    <select
                        id="dataset-select"
                        className="form-input"
                        value={selectedDataset?.id || ''}
                        onChange={(e) => {
                            const dataset = datasets.find(d => d.id === parseInt(e.target.value));
                            onDatasetSelect(dataset);
                        }}
                        required
                    >
                        <option value="">Selecciona un dataset...</option>
                        {datasets.map(dataset => (
                            <option key={dataset.id} value={dataset.id}>
                                {dataset.name} ({dataset.records} registros)
                            </option>
                        ))}
                    </select>
                )}
            </div>

            {/* Configuración de mapeo */}
            {showMapping && (
                <>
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
                            Esta columna se usará para hacer match con 'unique_identifier' en la BD
                        </small>
                    </div>

                    {/* Info del dataset seleccionado */}
                    <div className="callout callout--info" style={{ marginBottom: '1.5rem' }}>
                        <strong>Dataset seleccionado:</strong> {selectedDataset.name}
                        <br />
                        <strong>Registros actuales:</strong> {selectedDataset.records}
                        <br />
                        <strong>Campos existentes:</strong> {(selectedDataset.fields_to_preview || []).length}
                        {newFieldsCount > 0 && (
                            <>
                                <br />
                                <strong style={{ color: 'var(--color-warning, #ff9800)' }}>
                                    Se agregarán {newFieldsCount} campos nuevos
                                </strong>
                            </>
                        )}
                    </div>

                    {/* Mapeo de columnas */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>
                            Mapeo de columnas
                        </h3>
                        <p style={{ opacity: 0.7, marginBottom: '1rem', fontSize: '0.875rem' }}>
                            Mapea las columnas de tu archivo a los campos del dataset
                        </p>

                        <div className="table-scroll">
                            <table className="table">
                                <thead>
                                <tr>
                                    <th style={{ width: '35%' }}>Columna original</th>
                                    <th style={{ width: '35%' }}>Campo en BD</th>
                                    <th style={{ width: '15%', textAlign: 'center' }}>Estado</th>
                                    <th style={{ width: '15%', textAlign: 'center' }}>Llave</th>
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
                                                placeholder="Nombre del campo"
                                            />
                                        </td>
                                        <td style={{ textAlign: 'center' }}>
                                            {mapping.isNew ? (
                                                <span className="chip chip--warning">
                                                        Nuevo
                                                    </span>
                                            ) : (
                                                <span className="chip chip--success">
                                                        Existente
                                                    </span>
                                            )}
                                        </td>
                                        <td style={{ textAlign: 'center' }}>
                                            {primaryKey === mapping.originalName && (
                                                <span className="chip chip--primary">
                                                        PK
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
                            {loading ? 'Procesando...' : 'Actualizar dataset'}
                        </button>
                    </div>
                </>
            )}
        </form>
    );
};

export default ExistingDatasetSelector;