import React from 'react';

const PropertyTable = ({
                           paginatedData,
                           onShowDetails,
                           currentPage,
                           totalPages,
                           rowsPerPage,
                           setRowsPerPage,
                           onPageChange,
                           startIdx,
                           filteredRecords,
                           tableConfig,
                           selectedIds,
                           onToggleSelection,
                           onToggleAllSelection
                       }) => {
    const visibleColumns = tableConfig.columns.filter(col => col.showInTable);
    const primaryKey = tableConfig.primaryKey;

    const formatValue = (value, column) => {
        if (value === null || value === undefined) return '-';

        if (column.format && typeof column.format === 'function') {
            return column.format(value);
        }

        switch (column.type) {
            case 'currency':
                return `$${value.toLocaleString()}`;
            case 'number':
                return value.toLocaleString();
            default:
                return value;
        }
    };

    const currentPageIds = paginatedData.map(row => row[primaryKey]);
    const allCurrentPageSelected = currentPageIds.length > 0 &&
        currentPageIds.every(id => selectedIds?.has(id));

    return (
        <section className="card viewer-table">
            <div className="table-scroll">
                <table className="table">
                    <thead>
                    <tr>
                        <th style={{ width: '44px' }}>
                            <input
                                className="table-check"
                                type="checkbox"
                                checked={allCurrentPageSelected}
                                onChange={() => onToggleAllSelection?.(currentPageIds)}
                            />
                        </th>
                        {visibleColumns.map((column) => (
                            <th
                                key={column.key}
                                style={column.width ? { width: column.width } : undefined}
                            >
                                {column.label}
                            </th>
                        ))}
                        <th style={{ width: '120px' }}>ACTIONS</th>
                    </tr>
                    </thead>
                    <tbody>
                    {paginatedData.length === 0 ? (
                        <tr>
                            <td
                                colSpan={visibleColumns.length + 2}
                                style={{ textAlign: 'center', padding: '20px' }}
                            >
                                No records found
                            </td>
                        </tr>
                    ) : (
                        paginatedData.map((row) => (
                            <tr key={row[primaryKey]}>
                                <td>
                                    <input
                                        className="table-check"
                                        type="checkbox"
                                        checked={selectedIds?.has(row[primaryKey]) || false}
                                        onChange={() => onToggleSelection?.(row[primaryKey])}
                                    />
                                </td>
                                {visibleColumns.map((column) => (
                                    <td
                                        key={column.key}
                                        className={column.type === 'currency' ? 'property-price' : ''}
                                    >
                                        {formatValue(row[column.key], column)}
                                    </td>
                                ))}
                                <td>
                                    <button
                                        className="btn-details"
                                        onClick={() => onShowDetails(row[primaryKey])}
                                    >
                                        Más detalles
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>

            {/* Table Footer */}
            <div className="table-footer">
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <span className="label" style={{ margin: 0 }}>Rows per page</span>
                    <select
                        className="input input--sm"
                        value={rowsPerPage}
                        onChange={(e) => {
                            setRowsPerPage(parseInt(e.target.value));
                            onPageChange(1);
                        }}
                    >
                        <option>10</option>
                        <option>25</option>
                        <option>50</option>
                    </select>
                </div>

                <div className="label" style={{ margin: 0 }}>
                    Showing {filteredRecords > 0 ? startIdx + 1 : 0} to {Math.min(startIdx + rowsPerPage, filteredRecords)} of {filteredRecords} records
                </div>

                <div className="pager">
                    <button
                        className="chip"
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        ‹
                    </button>
                    {[...Array(totalPages)].map((_, i) => {
                        const page = i + 1;
                        if (
                            page === 1 ||
                            page === totalPages ||
                            (page >= currentPage - 1 && page <= currentPage + 1)
                        ) {
                            return (
                                <button
                                    key={page}
                                    className="chip"
                                    onClick={() => onPageChange(page)}
                                    aria-current={page === currentPage ? 'page' : undefined}
                                >
                                    {page}
                                </button>
                            );
                        } else if (page === currentPage - 2 || page === currentPage + 2) {
                            return <span key={page} className="chip">...</span>;
                        }
                        return null;
                    })}
                    <button
                        className="chip"
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        ›
                    </button>
                </div>
            </div>
        </section>
    );
};

export default PropertyTable;