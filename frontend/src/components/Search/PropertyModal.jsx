import React, { useState } from 'react';

const PropertyModal = ({ isOpen, property, onClose, tableConfig }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    if (!isOpen || !property) return null;

    // Función para formatear el valor según el tipo de columna
    const formatValue = (value, column) => {
        if (value === null || value === undefined) return '-';

        if (column.format && typeof column.format === 'function') {
            return column.format(value);
        }

        switch (column.type) {
            case 'currency':
                return `${value.toLocaleString()}`;
            case 'number':
                return value.toLocaleString();
            default:
                return value;
        }
    };

    const getPhotosArray = (value) => {
        if (!value) return [];

        if (typeof value === 'string') {
            return value.split(/[,;]/).map(url => url.trim()).filter(url => url);
        }

        if (Array.isArray(value)) {
            return value;
        }
        return [];
    };

    const renderPhotoGallery = (key, value) => {
        if (key === 'fotografia' && value) {
            const photos = getPhotosArray(value);

            if (photos.length === 0) return null;

            if (photos.length === 1) {
                return (
                    <div className="photo-single">
                        <img
                            src={photos[0]}
                            alt="Propiedad"
                            onError={(e) => {
                                e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23e5e7eb" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" fill="%239ca3af" font-family="sans-serif" font-size="18"%3EImagen no disponible%3C/text%3E%3C/svg%3E';
                            }}
                        />
                    </div>
                );
            }

            const nextImage = () => {
                setCurrentImageIndex((prev) => (prev + 1) % photos.length);
            };

            const prevImage = () => {
                setCurrentImageIndex((prev) => (prev - 1 + photos.length) % photos.length);
            };

            const goToImage = (index) => {
                setCurrentImageIndex(index);
            };

            return (
                <div className="photo-slider">
                    <div className="slider-container">
                        <button className="slider-btn prev" onClick={prevImage}>
                            ‹
                        </button>

                        <div className="slider-image-container">
                            <img
                                src={photos[currentImageIndex]}
                                alt={`Propiedad ${currentImageIndex + 1}`}
                                onError={(e) => {
                                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23e5e7eb" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" fill="%239ca3af" font-family="sans-serif" font-size="18"%3EImagen no disponible%3C/text%3E%3C/svg%3E';
                                }}
                            />
                            <div className="image-counter">
                                {currentImageIndex + 1} / {photos.length}
                            </div>
                        </div>

                        <button className="slider-btn next" onClick={nextImage}>
                            ›
                        </button>
                    </div>

                    <div className="slider-dots">
                        {photos.map((_, index) => (
                            <button
                                key={index}
                                className={`dot ${index === currentImageIndex ? 'active' : ''}`}
                                onClick={() => goToImage(index)}
                            />
                        ))}
                    </div>
                </div>
            );
        }
        return null;
    };

    const renderMapIfCoordinates = (key, value) => {
        if (key === 'coordenadas_maps' && value) {
            const [lat, lng] = value.split(',').map(coord => coord.trim());
            const mapUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${lat},${lng}&zoom=15`;

            return (
                <div className="map-container" style={{ marginTop: '8px' }}>
                    <iframe
                        width="100%"
                        height="300"
                        style={{ border: 0, borderRadius: '8px' }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={mapUrl}
                    />
                    <a
                        href={`https://www.google.com/maps?q=${lat},${lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'inline-block',
                            marginTop: '8px',
                            color: '#2563eb',
                            textDecoration: 'none',
                            fontSize: '14px'
                        }}
                    >
                        Ver en Google Maps →
                    </a>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="modal active" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">Detalles de la Propiedad</h2>
                    <button className="modal-close" onClick={onClose}>
                        ×
                    </button>
                </div>
                <div className="modal-body">
                    {tableConfig.columns.map((column) => (
                        <div key={column.key} className="detail-row">
                            <div className="detail-label">{column.label}:</div>
                            <div className={`detail-value ${column.type === 'currency' ? 'property-price' : ''}`}>
                                {column.key !== 'fotografia' && formatValue(property[column.key], column)}
                                {renderPhotoGallery(column.key, property[column.key])}
                                {renderMapIfCoordinates(column.key, property[column.key])}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PropertyModal;