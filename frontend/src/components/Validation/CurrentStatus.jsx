import React from 'react';
import DashboardCard from '../Dashboard/DashboardCard';

const CurrentStatus = ({ headline, message, primaryLabel, secondaryLabel }) => {
    return (
        <DashboardCard title="Estado actual">
            <div className="label" style={{marginBottom:'6px'}}>
                {headline}
            </div>
            <div className="form-help" style={{margin:0}}>
                {message}
            </div>
            <div className="v-actions">
                <button className="btn">{primaryLabel}</button>
                {secondaryLabel && (
                    <button className="btn btn--secondary">{secondaryLabel}</button>
                )}
            </div>
        </DashboardCard>
    );
};

export default CurrentStatus;