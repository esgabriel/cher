import React from 'react';

const Pill = ({ label, type = 'muted', className = '' }) => {
    return (
        <span className={`pill pill--${type} ${className}`}>
            {label || children}
        </span>
    );
};

export default Pill;