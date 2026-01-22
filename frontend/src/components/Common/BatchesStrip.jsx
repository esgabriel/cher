import React from 'react';

const BatchesStrip = ({ title, subtitle }) => {
    return (
        <div className="callout batches-strip" role="note" aria-label="Compliance">
            <div className="extraction-hero__actions" aria-label="Primary actions">
                <button className="btn btn--secondary btn--fit" type="button">
                    {title}
                </button>
                <button className="btn btn--fit" type="button">
                    {subtitle}
                </button> 
            </div>
        </div>
    );
};

export default BatchesStrip;