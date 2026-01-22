import React from 'react';
import Card from '../../Common/Card';

const DatasetsTable = ({ datasets, onSelect, selectedId, onDelete, onView, totalCount }) => {
    const formatDate = (dateString) => {
        if (!dateString) return '—';
        const date = new Date(dateString);
        const now = new Date();
        const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Hoy';
        if (diffDays === 1) return 'Ayer';
        if (diffDays < 7) return `Hace ${diffDays}d`;

        return date.toLocaleDateString('es-MX', {
            month: 'short',
            day: 'numeric',
            year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
        });
    };

    const getStatusInfo = (dataset) => {
        // Por ahora todos son "Activo", pero puedes agregar lógica aquí
        return {
            label: 'Activo',
            class: 'pill--success'
        };
    };

    const getPiiInfo = (dataset) => {
        // Lógica para determinar nivel de PII basado en fields_to_preview
        // Por ahora retorna "Ninguno" pero puedes agregar lógica
        const piiFields = ['email', 'phone', 'telefono', 'celular', 'dni', 'curp', 'rfc'];
        const fields = dataset.fields_to_preview || [];
        const hasPii = fields.some(field =>
            piiFields.some(piiField => field.toLowerCase().includes(piiField))
        );

        if (hasPii) {
            return { label: 'Alto', class: 'pill--danger' };
        }
        return { label: 'Ninguno', class: 'pill--muted' };
    };

    return (
        <Card className="datasets-tableCard">
            <div className="card__header datasets-tableCard__header">
                <h2 className="card__title">Conjuntos de datos</h2>
                <div className="form-help">
                    Mostrando {datasets.length} {totalCount && totalCount !== datasets.length ? `de ${totalCount}` : ''} conjuntos de datos
                </div>
            </div>

            <div className="card__body">
                {/* Vista Escritorio */}
                <div className="table-scroll" role="region" aria-label="Tabla de conjuntos de datos">
                    <table className="table">
                        <thead>
                        <tr>
                            <th>Conjunto de datos</th>
                            <th>Fuente</th>
                            <th>Registros</th>
                            <th>Campos</th>
                            <th>PII</th>
                            <th>Actualizado</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                        </thead>
                        <tbody>
                        {datasets.map((ds) => {
                            const status = getStatusInfo(ds);
                            const pii = getPiiInfo(ds);

                            return (
                                <tr
                                    key={ds.id}
                                    onClick={() => onSelect(ds)}
                                    style={{
                                        cursor: 'pointer',
                                        backgroundColor: selectedId === ds.id ? 'var(--bg-element-hover)' : ''
                                    }}
                                >
                                    <td>
                                        <strong>{ds.name}</strong>
                                    </td>
                                    <td>
                                            <span style={{ fontSize: '0.875rem', opacity: 0.7 }}>
                                                {ds.filename || '—'}
                                            </span>
                                    </td>
                                    <td>
                                            <span className="chip">
                                                {(ds.records || 0).toLocaleString('es-MX')}
                                            </span>
                                    </td>
                                    <td>
                                            <span className="chip chip--muted">
                                                {(ds.fields_to_preview || []).length}
                                            </span>
                                    </td>
                                    <td>
                                        <span className={`pill ${pii.class}`}>{pii.label}</span>
                                    </td>
                                    <td>
                                            <span style={{ fontSize: '0.875rem' }}>
                                                {formatDate(ds.updated_at || ds.created_at)}
                                            </span>
                                    </td>
                                    <td>
                                        <span className={`pill ${status.class}`}>{status.label}</span>
                                    </td>
                                    <td>
                                        <div className="datasets-rowActions">
                                            <button
                                                className="chip"
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onView(ds.id);
                                                }}
                                            >
                                                Ver
                                            </button>
                                            <button
                                                className="chip chip--danger"
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onDelete(ds.id, ds.name);
                                                }}
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                </div>

                {/* Vista Móvil */}
                <div className="datasets-mobile" aria-label="Lista móvil de conjuntos de datos">
                    <div className="doc-list">
                        {datasets.map((ds) => {
                            const status = getStatusInfo(ds);

                            return (
                                <div
                                    className="doc"
                                    key={ds.id}
                                    onClick={() => onSelect(ds)}
                                    style={{
                                        backgroundColor: selectedId === ds.id ? 'var(--bg-element-hover)' : ''
                                    }}
                                >
                                    <div className="doc__left">
                                        <div className="doc__icon" aria-hidden="true">
                                            <span className="appmark">DS</span>
                                        </div>
                                        <div className="doc__text">
                                            <div className="doc__title">{ds.name}</div>
                                            <div className="doc__meta">
                                                {(ds.records || 0).toLocaleString('es-MX')} registros · {(ds.fields_to_preview || []).length} campos
                                            </div>
                                        </div>
                                    </div>
                                    <div className="doc__right">
                                        <span className={`pill ${status.class}`}>{status.label}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default DatasetsTable;