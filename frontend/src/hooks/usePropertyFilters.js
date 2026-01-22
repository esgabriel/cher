// hooks/usePropertyFilters.js
import { useState } from 'react';

export const usePropertyFilters = () => {
    const [filters, setFilters] = useState({
        folio: '',
        estado: '',
        ciudad: '',
        etapa_procesal: '',
        precio_piso_salidaMin: '',
        precio_piso_salidaMax: '',
        ejecutivo: ''
    });

    const applyFilters = (data) => {
        return data.filter(item => {
            // Filtro por folio
            if (filters.folio && !item.folio.toLowerCase().includes(filters.folio.toLowerCase())) {
                return false;
            }

            // Filtro por estado
            if (filters.estado && item.estado !== filters.estado) {
                return false;
            }

            // Filtro por ciudad
            if (filters.ciudad && !item.ciudad.toLowerCase().includes(filters.ciudad.toLowerCase())) {
                return false;
            }

            // Filtro por etapa procesal
            if (filters.etapa_procesal && item.etapa_procesal !== filters.etapa_procesal) {
                return false;
            }

            // Filtro por ejecutivo
            if (filters.ejecutivo && !item.ejecutivo.toLowerCase().includes(filters.ejecutivo.toLowerCase())) {
                return false;
            }

            // Filtro por precio mínimo
            if (filters.precio_piso_salidaMin && item.precio_piso_salida < parseFloat(filters.precio_piso_salidaMin)) {
                return false;
            }

            // Filtro por precio máximo
            if (filters.precio_piso_salidaMax && item.precio_piso_salida > parseFloat(filters.precio_piso_salidaMax)) {
                return false;
            }

            return true;
        });
    };

    const clearFilters = () => {
        setFilters({
            folio: '',
            estado: '',
            ciudad: '',
            etapa_procesal: '',
            precio_piso_salidaMin: '',
            precio_piso_salidaMax: '',
            ejecutivo: ''
        });
    };

    return {
        filters,
        setFilters,
        applyFilters,
        clearFilters
    };
};