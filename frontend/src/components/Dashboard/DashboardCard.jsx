import React from 'react';

const DashboardCard = ({ title, children, extraClass = '' }) => {
    return (
        <section className={`card ${extraClass}`} aria-label={title}>
            
            <div className="card__header dash-card__header">
                <h2 className="card__title">{title}</h2>
            </div>

            <div className="card__body">
                {children}
            </div>
            
        </section>
    );
};

export default DashboardCard;