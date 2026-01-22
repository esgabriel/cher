import React from 'react';
import DetailsCard from '../../Common/DetailsCard';

const DatasetsDetails = ({ dataset, onClose, onView, onUpdate }) => {
    if (!dataset) return null;

    const formatDate = (dateString) => {
        if (!dateString) return '—';
        const date = new Date(dateString);
        return date.toLocaleDateString('es-MX', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const items = [
        {
            label: 'Dataset seleccionado',
            value: dataset.name
        },
        {
            label: 'Archivo original',
            value: dataset.filename || 'Sin información'
        },
        {
            label: 'Total de registros',
            value: (dataset.records || 0).toLocaleString('es-MX')
        },
        {
            label: 'Campos disponibles',
            value: `${(dataset.fields_to_preview || []).length} campos`
        },
        {
            label: 'Lista de campos',
            value: (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginTop: '0.25rem' }}>
                    {(dataset.fields_to_preview || []).map((field, idx) => (
                        <span key={idx} className="chip chip--sm chip--muted">
                            {field}
                        </span>
                    ))}
                </div>
            )
        },
        {
            label: 'Creado',
            value: formatDate(dataset.created_at)
        },
        {
            label: 'Última actualización',
            value: formatDate(dataset.updated_at)
        },
        {
            label: 'ID del dataset',
            value: <code>#{dataset.id}</code>
        }
    ];

    const actions = (
        <>
            <button
                className="btn btn--secondary btn--fit"
                type="button"
                onClick={() => onView(dataset.id)}
            >
                Ver detalles completos
            </button>
            <button
                className="btn btn--secondary btn--fit"
                type="button"
                onClick={onUpdate}
            >
                Actualizar datos
            </button>
            <button
                className="btn btn--fit"
                type="button"
                onClick={onClose}
            >
                Cerrar panel
            </button>
        </>
    );

    return (
        <DetailsCard
            title="Detalles del dataset"
            className="datasets-detailsCard"
            actionsClassName="datasets-detailsActions"
            items={items}
            actions={actions}
            footerInfo={`Este dataset contiene ${(dataset.records || 0).toLocaleString('es-MX')} registros distribuidos en ${(dataset.fields_to_preview || []).length} campos diferentes.`}
        />
    );
};

export default DatasetsDetails;