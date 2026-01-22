import React from 'react';

const SavedSearches = ({ savedSearches, onSave, onApply, onDelete }) => {
    return (
        <section className="saved-searches-section">
            <h3 style={{ marginBottom: '16px', color: '#f1f5f9', fontSize: '16px' }}>
                Búsquedas guardadas
            </h3>
            <div className="saved-searches">
                {/* Save button */}
                <div
                    className="saved-search"
                    onClick={onSave}
                    style={{ background: 'rgba(34,197,94,0.1)', borderColor: 'rgba(34,197,94,0.3)' }}
                >
                    <div className="saved-search__title">💾 Guardar consulta actual</div>
                    <div className="saved-search__info">Guarda la búsqueda actual</div>
                </div>

                {/* Saved searches list */}
                {savedSearches.map((search, idx) => (
                    <div
                        key={idx}
                        className="saved-search"
                        onClick={() => onApply(search)}
                        style={{ position: 'relative' }}
                    >
                        <div className="saved-search__title">{search.title}</div>
                        <div className="saved-search__info">{search.info}</div>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete(idx);
                            }}
                            style={{
                                position: 'absolute',
                                top: '8px',
                                right: '8px',
                                background: 'rgba(239,68,68,0.2)',
                                border: '1px solid rgba(239,68,68,0.4)',
                                color: '#f87171',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '11px'
                            }}
                        >
                            Eliminar
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SavedSearches;