import { useState } from 'react';

export const useSelection = () => {
    const [selectedIds, setSelectedIds] = useState(new Set());

    const toggleSelection = (id) => {
        setSelectedIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    const toggleAllSelection = (ids) => {
        setSelectedIds(prev => {
            const newSet = new Set(prev);
            const allSelected = ids.every(id => newSet.has(id));

            if (allSelected) {
                // Deseleccionar todos los IDs de la página actual
                ids.forEach(id => newSet.delete(id));
            } else {
                // Seleccionar todos los IDs que no están ya seleccionados
                ids.forEach(id => newSet.add(id));
            }
            return newSet;
        });
    };

    const clearSelection = () => {
        setSelectedIds(new Set());
    };

    const isSelected = (id) => {
        return selectedIds.has(id);
    };

    const getSelectedCount = () => {
        return selectedIds.size;
    };

    return {
        selectedIds, // Ya es un Set
        toggleSelection,
        toggleAllSelection,
        clearSelection,
        isSelected,
        getSelectedCount
    };
};