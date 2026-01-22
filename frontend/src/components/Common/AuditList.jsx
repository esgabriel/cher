import React from 'react';

const AuditList = ({ items }) => {
    return (
        <ul className="audit-list">
            {items.map((item, index) => (
                <li key={index} className="audit-item">
                    {item.icon ? (
                        <div aria-hidden="true">{item.icon}</div>
                    ) : (
                        <span className={item.iconClass || 'alert__dot'} aria-hidden="true"></span>
                    )}
                    
                    <div>
                        <div className="audit-item__title">{item.title}</div>
                        <div className="audit-item__meta">{item.meta}</div>
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default AuditList;