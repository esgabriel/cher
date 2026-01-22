import React from 'react';

const TableSelector = ({ datasets, selectedDataset, onTableSelect }) => {
    return (
        <section className="viewer-controls">
            <div className="viewer-controls__top">
                <div className="viewer-field">
                    <label className="label" htmlFor="table">Seleccionar base de datos</label>
                    <select
                        id="table"
                        className="input"
                        value={selectedDataset || ''}
                        onChange={(e) => onTableSelect(e.target.value)}
                    >
                        <option value="">-- Seleccionar --</option>
                        {datasets.map((dataset) => (
                            <option key={dataset.id} value={dataset.id}>
                                {dataset.name} ({dataset.records} registros)
                            </option>
                        ))}
                    </select>
                    {selectedDataset && datasets.length > 0 && (
                        <small style={{ display: 'block', marginTop: '0.5rem', opacity: 0.7 }}>
                            Dataset seleccionado: {datasets.find(d => d.id === selectedDataset)?.name}
                        </small>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TableSelector;