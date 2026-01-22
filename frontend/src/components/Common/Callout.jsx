import React from 'react';

const Callout = ({ title, description, icon, extraClass = '' }) => {
    return (
        <div className={`callout ${extraClass}`}>
            <span className="callout__icon" aria-hidden="true">
                {icon || (
                    <svg className="icon" viewBox="0 0 24 24" fill="none">
                        <path d="M12 9v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M10.3 4.3h3.4L21 20H3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                    </svg>
                )}
            </span>
            <div>
                {title && <div className="callout__title">{title}</div>}
                <div className="callout__desc">{description}</div>
            </div>
        </div>
    );
};

export default Callout;