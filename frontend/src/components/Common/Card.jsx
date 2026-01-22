import React from 'react';

const Card = ({ 
    title, 
    children, 
    className = '', 
    headerAction, 
    as: Tag = 'section'
}) => {
    return (
        <Tag className={`card ${className}`} aria-label={title}>
            {title && (
                <div className="card__header dash-card__header">
                    <h2 className="card__title">{title}</h2>
                    {headerAction && <div>{headerAction}</div>}
                </div>
            )}
            <div className="card__body">
                {children}
            </div>
        </Tag>
    );
};

export default Card;