import React from 'react';

const PropertyKPIs = ({ totalRecords, filteredRecords, avgPrice, uniqueStates }) => {
    return (
        <section className="viewer-kpis">
            <div className="card kpi kpi--blue">
                <div className="kpi__top">
                    <div>
                        <div className="kpi__label">Total de Items</div>
                        <div className="kpi__value">{totalRecords}</div>
                    </div>
                </div>
            </div>

            <div className="card kpi kpi--green">
                <div className="kpi__top">
                    <div>
                        <div className="kpi__label">Resultados Filtrados</div>
                        <div className="kpi__value">{filteredRecords}</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PropertyKPIs;