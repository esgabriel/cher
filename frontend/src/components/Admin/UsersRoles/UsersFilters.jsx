import React from 'react';

const UsersFilters = ({ filters, onFilterChange, onClear }) => {
    
    const { search, role, status, mfa, dateFrom, dateTo } = filters || {};

    return (
        <div className="ur-filters" aria-label="Búsqueda y filtros">
            
            {/* Search input */}
            <input 
                className="input input--sm" 
                type="search" 
                placeholder="Buscar nombre, email..." 
                style={{minWidth: '240px'}}
                value={search || ''}
                onChange={(e) => onFilterChange('search', e.target.value)}
            />

            {/* Select role */}
            <select 
                className="input input--sm" 
                aria-label="Filtro de rol" 
                value={role || 'all'} 
                onChange={(e) => onFilterChange('role', e.target.value)}
            >
                <option value="all">Rol: Todos</option>
                <option value="admin">Admin</option>
                <option value="user">Usuario</option>
            </select>

            {/* Select status */}
            <select 
                className="input input--sm" 
                aria-label="Filtro de estado" 
                value={status || 'all'}
                onChange={(e) => onFilterChange('status', e.target.value)}
            >
                <option value="all">Estado: Todos</option>
                <option value="approved">Aprobado</option>
                <option value="pending_start">Pendiente</option>
                <option value="rejected">Rechazado</option>
                <option value="deleted">Desactivado</option>
            </select>

            {/* Select MFA */}
            <select 
                className="input input--sm" 
                aria-label="Filtro MFA" 
                value={mfa || 'all'}
                onChange={(e) => onFilterChange('mfa', e.target.value)}
            >
                <option value="all">MFA: Cualquiera</option>
                <option value="enabled">Política Habilitada</option>
                <option value="disabled">Política Deshabilitada</option>
            </select>

            {/* Date range */}
            <div className="ur-date" aria-label="Rango de fechas">
                <input 
                    className="input input--sm" 
                    type="text" 
                    placeholder="Desde" 
                    onFocus={(e) => e.target.type = 'date'} 
                    onBlur={(e) => e.target.type = 'text'}
                    value={dateFrom || ''}
                    onChange={(e) => onFilterChange('dateFrom', e.target.value)}
                />
                <input 
                    className="input input--sm" 
                    type="text" 
                    placeholder="Hasta" 
                    onFocus={(e) => e.target.type = 'date'} 
                    onBlur={(e) => e.target.type = 'text'}
                    value={dateTo || ''}
                    onChange={(e) => onFilterChange('dateTo', e.target.value)}
                />
            </div>

            {/* Clear button */}
            <button 
                className="btn btn--secondary btn--fit" 
                type="button"
                onClick={onClear}
            >
                Limpiar
            </button>
        </div>
    );
};

export default UsersFilters;