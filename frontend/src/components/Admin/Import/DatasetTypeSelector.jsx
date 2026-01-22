import React from 'react';

const DatasetTypeSelector = ({ onSelect }) => {
    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 0' }}>
            <h2 className="card__title" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                Selecciona el tipo de dataset
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {/* Nueva base de datos */}
                <button
                    className="card"
                    onClick={() => onSelect('new')}
                    style={{
                        border: '2px solid var(--color-border, #e0e0e0)',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        padding: '2rem',
                        textAlign: 'center',
                        background: 'white'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-primary, #007bff)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-border, #e0e0e0)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}
                >
                    <div style={{ marginBottom: '1rem' }}>
                        <svg
                            style={{ width: '48px', height: '48px', margin: '0 auto', color: 'var(--color-primary, #007bff)' }}
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <path
                                d="M12 5v14M5 12h14"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <circle
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                        </svg>
                    </div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Nueva base de datos</h3>
                    <p style={{ fontSize: '0.875rem', opacity: 0.7, margin: 0 }}>
                        Crear un nuevo dataset con estos datos
                    </p>
                </button>

                {/* Base de datos existente */}
                <button
                    className="card"
                    onClick={() => onSelect('existing')}
                    style={{
                        border: '2px solid var(--color-border, #e0e0e0)',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        padding: '2rem',
                        textAlign: 'center',
                        background: 'white'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-primary, #007bff)';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-border, #e0e0e0)';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}
                >
                    <div style={{ marginBottom: '1rem' }}>
                        <svg
                            style={{ width: '48px', height: '48px', margin: '0 auto', color: 'var(--color-success, #28a745)' }}
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <path
                                d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <polyline
                                points="3.27 6.96 12 12.01 20.73 6.96"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <line
                                x1="12"
                                y1="22.08"
                                x2="12"
                                y2="12"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Base de datos existente</h3>
                    <p style={{ fontSize: '0.875rem', opacity: 0.7, margin: 0 }}>
                        Actualizar o agregar a un dataset existente
                    </p>
                </button>
            </div>
        </div>
    );
};

export default DatasetTypeSelector;