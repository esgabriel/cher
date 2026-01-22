import { useState } from 'react';

export const useSavedSearches = (initialSearches) => {
    const [savedSearches, setSavedSearches] = useState(initialSearches);

    const handleSaveSearch = (filters, filteredData) => {
        const hasActiveFilters = Object.values(filters).some(f => f !== '');
        if (!hasActiveFilters) {
            alert('Aplique al menos un filtro antes de guardar la búsqueda.');
            return;
        }

        const title = prompt('Introduzca un nombre para esta búsqueda:');
        if (!title || title.trim() === '') return;

        const activeFilters = {};
        Object.entries(filters).forEach(([key, value]) => {
            if (value) activeFilters[key] = value;
        });

        let info = '';
        if (filters.estado && filters.municipio) info = `${filters.estado} - ${filters.municipio}`;
        else if (filters.estado) info = filters.estado;
        else if (filters.municipio) info = filters.municipio;

        if (filters.precioMin && filters.precioMax) {
            info += (info ? ', ' : '') + `$${parseFloat(filters.precioMin).toLocaleString()} - $${parseFloat(filters.precioMax).toLocaleString()}`;
        } else if (filters.precioMin) {
            info += (info ? ', ' : '') + `De $${parseFloat(filters.precioMin).toLocaleString()}`;
        } else if (filters.precioMax) {
            info += (info ? ', ' : '') + `Arriba de $${parseFloat(filters.precioMax).toLocaleString()}`;
        }

        if (!info) info = `${filteredData.length} resultados`;

        setSavedSearches([...savedSearches, { title: title.trim(), filters: activeFilters, info }]);
    };

    const handleApplySavedSearch = (search, setFilters) => {
        setFilters({
            folio: search.filters.folio || '',
            estado: search.filters.estado || '',
            municipio: search.filters.municipio || '',
            precioMin: search.filters.precioMin || '',
            precioMax: search.filters.precioMax || ''
        });
    };

    const handleDeleteSavedSearch = (index) => {
        if (confirm('¿Está seguro de que desea eliminar esta búsqueda guardada?')) {
            setSavedSearches(savedSearches.filter((_, i) => i !== index));
        }
    };

    return {
        savedSearches,
        handleSaveSearch,
        handleApplySavedSearch,
        handleDeleteSavedSearch
    };
};