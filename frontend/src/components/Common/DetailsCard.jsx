import React from 'react';
import Card from './Card'; 

const DetailsCard = ({
    title = "Detalles",
    items = [],
    actions,
    footerInfo,
    className = '',
    actionsClassName = 'details-actions',
    emptyState = "No hay detalles disponibles",
    tag = 'div' 
}) => {
    
    if (!items || items.length === 0) {
        return (
            <Card as={tag} className={`details-card ${className}`} title={title}>
                <div className="text-muted text-center py-4">{emptyState}</div>
            </Card>
        );
    }

    return (
        <Card as={tag} className={`details-card ${className}`} title={title}>
            
            <dl className="meta-grid" aria-label={`Cuadrícula de ${title}`}>
                {items.map((item, index) => (
                    <div key={index} className="meta-item">
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                    </div>
                ))}
            </dl>

            {actions && (
                <div className={actionsClassName} aria-label="Acciones de detalles">
                    {actions}
                </div>
            )}

            {footerInfo && (
                <div className="form-help">
                    {footerInfo}
                </div>
            )}
        </Card>
    );
};

export default DetailsCard;