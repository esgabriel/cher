import React from 'react';
import { Link } from 'react-router-dom';

const StatsRow = ({ items, wrapperClass = 'dash-kpis', defaultColor }) => {
    
    const getKpiClass = (index) => {
        const colors = ['kpi--blue', 'kpi--purple', 'kpi--green', 'kpi--orange', 'kpi--blue'];
        return colors[index % colors.length];
    };

    return (
        <div className={wrapperClass} aria-label="KPIs">
            {items.map((item, index) => {
                let colorClass = item.color || defaultColor || getKpiClass(index);
                if (colorClass && !colorClass.startsWith('kpi--') && !colorClass.includes(' ')) {
                    colorClass = `kpi--${colorClass}`;
                }

                const CardContent = (
                    <div className="kpi__top">
                        <div>
                            <div className="kpi__label">{item.label}</div>
                            <div className="kpi__value">{item.value}</div>
                            
                            {item.caption && <div className="kpi__caption">{item.caption}</div>}
                            
                            {item.helpText && (
                                <div className="form-help" style={{ marginTop: '0.25rem' }}>
                                    {item.helpText}
                                </div>
                            )}
                        </div>
                        
                        {item.delta && (
                            <span className="pill pill--muted dash-kpiDelta">{item.delta}</span>
                        )}
                        {item.icon && (
                            <div className="kpi__icon" aria-hidden="true">{item.icon}</div>
                        )}
                    </div>
                );

                if (item.link) {
                    return (
                        <Link key={index} to={item.link} className={`card kpi ${colorClass} adminov-kpi`}>
                            {CardContent}
                        </Link>
                    );
                }

                return (
                    <div key={index} className={`card kpi ${colorClass}`}>
                        {CardContent}
                    </div>
                );
            })}
        </div>
    );
};

export default StatsRow;