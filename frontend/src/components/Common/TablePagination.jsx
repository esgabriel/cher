import React from 'react';

const TablePagination = ({ 
    infoText,
    onPrev, 
    onNext, 
    currentPage = 1,
    totalPages = 3,
    disablePrev = false,
    disableNext = false,
    extraClass = "table-footer" 
}) => {
    
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className={extraClass} aria-label="Paginación">
            <div className="form-help">
                {infoText || (
                    <>Rows per page: <strong>10</strong> · Showing <strong>1–10</strong> of <strong>48</strong></>
                )}
            </div>

            <div className="pager" aria-label="Controles de página">
                <button 
                    className="chip" 
                    type="button" 
                    onClick={onPrev}
                    disabled={disablePrev}
                    aria-label="Previous page"
                >
                    &larr;
                </button>

                {pages.map((page) => (
                    <button 
                        key={page}
                        className="chip" 
                        type="button" 
                        aria-label={`Page ${page}`}
                    >
                        {page}
                    </button>
                ))}

                <button 
                    className="chip" 
                    type="button" 
                    onClick={onNext}
                    disabled={disableNext}
                    aria-label="Next page"
                >
                    &rarr;
                </button>
            </div>
        </div>
    );
};

export default TablePagination;