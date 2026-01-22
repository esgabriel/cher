import React from 'react';

const PropertyFilters = ({ filters, setFilters, onClear, filterConfig }) => {
    const handleChange = (key, value) => {
        setFilters({ ...filters, [key]: value });
    };

    const renderFilterInput = (filter) => {
        const value = filters[filter.key] || '';

        switch (filter.type) {
            case 'select':
                return (
                    <select
                        id={`${filter.key}Filter`}
                        className="input"
                        value={value}
                        onChange={(e) => handleChange(filter.key, e.target.value)}
                    >
                        {filter.options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                );

            case 'number':
                return (
                    <input
                        id={`${filter.key}Filter`}
                        className="input"
                        type="number"
                        placeholder={filter.placeholder || ''}
                        value={value}
                        onChange={(e) => handleChange(filter.key, e.target.value)}
                    />
                );

            case 'text':
            default:
                return (
                    <input
                        id={`${filter.key}Filter`}
                        className="input"
                        type="text"
                        placeholder={filter.placeholder || ''}
                        value={value}
                        onChange={(e) => handleChange(filter.key, e.target.value)}
                    />
                );
        }
    };

    return (
        <section className="viewer-controls">
            <div className="viewer-controls__filters">
                {filterConfig.map((filter) => (
                    <div key={filter.key} className="viewer-field">
                        <label className="label" htmlFor={`${filter.key}Filter`}>
                            {filter.label}
                        </label>
                        {renderFilterInput(filter)}
                    </div>
                ))}

                <button className="btn btn--secondary" onClick={onClear}>
                    Clear
                </button>
            </div>
        </section>
    );
};

export default PropertyFilters;