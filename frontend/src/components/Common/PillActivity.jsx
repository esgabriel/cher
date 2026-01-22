import React from 'react';

const Pill = ({ label, type = 'muted', className = '' }) => {
    return (
        <span>
            {label || children}
        </span>
    );
};

export default Pill;