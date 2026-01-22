import React from 'react';

const MetaGrid = ({ items }) => {
    return (
        <dl className="meta-grid">
            {items.map((item, index) => (
                <div key={index} className="meta-item">
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                </div>
            ))}
        </dl>
    );
};

export default MetaGrid;