import React, { useState, useEffect } from 'react';
import AppHero from '../../../components/Common/AppHero';
import TableSelector from '../../../components/Search/TableSelector';
import SavedSearches from '../../../components/Search/SavedSearches';
import PropertyFilters from '../../../components/Search/PropertyFilters';
import PropertyKPIs from '../../../components/Search/PropertyKPIs';
import PropertyTable from '../../../components/Search/PropertyTable';
import PropertyModal from '../../../components/Search/PropertyModal';
import PDFExportButton from '../../../components/Search/PDFExportButton';
import { datasetService, datasetDetailService, savedQueryService } from '../../../services/datasetService';
import { useSelection } from '../../../hooks/useSelection';

const Search = () => {
    const [datasets, setDatasets] = useState([]);
    const [selectedDataset, setSelectedDataset] = useState(null);
    const [currentData, setCurrentData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [savedSearches, setSavedSearches] = useState([]);
    const [filters, setFilters] = useState({});
    const [filterConfig, setFilterConfig] = useState([]);
    const [tableConfig, setTableConfig] = useState({
        columns: [],
        primaryKey: 'unique_identifier'
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProperty, setSelectedProperty] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const {
        selectedIds,
        toggleSelection,
        toggleAllSelection,
        clearSelection,
        getSelectedCount
    } = useSelection();

    useEffect(() => {
        document.body.setAttribute('data-page', 'search');
        fetchDatasets();

        return () => {
            document.body.removeAttribute('data-page');
        };
    }, []);

    // Cargar datasets disponibles
    const fetchDatasets = async () => {
        try {
            const result = await datasetService.getAll();
            if (result.success) {
                setDatasets(result.data || []);
            }
        } catch (err) {
            console.error('Error loading datasets:', err);
        }
    };

    // Cargar búsquedas guardadas cuando se selecciona un dataset
    useEffect(() => {
        if (selectedDataset) {
            fetchSavedSearches();
        }
    }, [selectedDataset]);

    const fetchSavedSearches = async () => {
        try {
            const result = await savedQueryService.getByDataset(selectedDataset.id);
            if (result.success) {
                const formatted = (result.data || []).map(sq => ({
                    id: sq.id,
                    title: sq.query.title || 'Sin título',
                    filters: sq.query,
                    info: generateSearchInfo(sq.query),
                    created_at: sq.created_at
                }));
                setSavedSearches(formatted);
            }
        } catch (err) {
            console.error('Error loading saved searches:', err);
        }
    };

    const generateSearchInfo = (query) => {
        const activeFilters = Object.entries(query)
            .filter(([key, value]) => value && !['title', 'info'].includes(key))
            .slice(0, 3);

        if (activeFilters.length === 0) return 'Sin filtros';

        return activeFilters.map(([key, value]) =>
            `${key.replace(/_/g, ' ')}: ${value}`
        ).join(', ');
    };

    // Seleccionar dataset
    const handleTableSelect = async (datasetId) => {
        if (!datasetId) {
            setSelectedDataset(null);
            setCurrentData([]);
            setFilteredData([]);
            clearSelection();
            return;
        }

        const dataset = datasets.find(d => d.id === parseInt(datasetId));
        if (!dataset) return;

        setSelectedDataset(dataset);
        clearSelection();
        setFilters({});
        setCurrentPage(1);

        // Configurar columnas dinámicas
        const columns = (dataset.fields_to_preview || []).map(field => ({
            key: field,
            label: field.replace(/_/g, ' ').toUpperCase(),
            showInTable: true,
            type: inferFieldType(field)
        }));

        setTableConfig({
            columns,
            primaryKey: 'unique_identifier'
        });

        // Configurar filtros dinámicos
        const dynamicFilters = (dataset.fields_to_preview || []).map(field => ({
            key: field,
            label: field.replace(/_/g, ' ').toUpperCase(),
            type: inferFieldType(field) === 'currency' || inferFieldType(field) === 'number' ? 'number' : 'text',
            placeholder: `Buscar por ${field}...`
        }));

        setFilterConfig(dynamicFilters);

        // Cargar datos
        await fetchDatasetData(dataset.id, {}, 1);
    };

    const inferFieldType = (fieldName) => {
        const lowerField = fieldName.toLowerCase();
        if (lowerField.includes('precio') || lowerField.includes('price') || lowerField.includes('costo')) {
            return 'currency';
        }
        if (lowerField.includes('cantidad') || lowerField.includes('numero') || lowerField.includes('count')) {
            return 'number';
        }
        return 'text';
    };

    // Buscar datos con filtros
    const fetchDatasetData = async (datasetId, appliedFilters = {}, page = 1) => {
        setLoading(true);
        try {
            const result = await datasetDetailService.search(
                datasetId,
                appliedFilters,
                page,
                rowsPerPage
            );

            if (result.success) {
                const records = (result.data.data || []).map(item => ({
                    unique_identifier: item.unique_identifier,
                    ...item.detail_info,
                    _id: item.id
                }));

                setCurrentData(records);
                setFilteredData(records);
                setTotalRecords(result.data.total || 0);
                setTotalPages(result.data.last_page || 1);
                setCurrentPage(result.data.current_page || 1);
            }
        } catch (err) {
            setError(err.message);
            console.error('Error fetching dataset data:', err);
        } finally {
            setLoading(false);
        }
    };

    // Aplicar filtros
    useEffect(() => {
        if (selectedDataset) {
            const activeFilters = Object.fromEntries(
                Object.entries(filters).filter(([_, value]) => value !== '')
            );
            fetchDatasetData(selectedDataset.id, activeFilters, 1);
        }
    }, [filters]);

    // Guardar búsqueda
    const handleSaveSearch = async () => {
        const hasActiveFilters = Object.values(filters).some(f => f !== '');
        if (!hasActiveFilters) {
            alert('Aplique al menos un filtro antes de guardar la búsqueda.');
            return;
        }

        const title = prompt('Introduzca un nombre para esta búsqueda:');
        if (!title || title.trim() === '') return;

        try {
            const result = await savedQueryService.save(
                selectedDataset.id,
                filters,
                title.trim()
            );

            if (result.success) {
                alert('Búsqueda guardada exitosamente');
                fetchSavedSearches();
            }
        } catch (err) {
            alert(err.message);
        }
    };

    // Aplicar búsqueda guardada
    const handleApplySavedSearch = (search) => {
        const newFilters = { ...search.filters };
        delete newFilters.title;
        delete newFilters.info;
        setFilters(newFilters);
    };

    // Eliminar búsqueda guardada
    const handleDeleteSavedSearch = async (index) => {
        const search = savedSearches[index];
        if (!search || !search.id) return;

        if (!confirm('¿Está seguro de que desea eliminar esta búsqueda guardada?')) {
            return;
        }

        try {
            const result = await savedQueryService.delete(search.id);
            if (result.success) {
                alert('Búsqueda eliminada exitosamente');
                fetchSavedSearches();
            }
        } catch (err) {
            alert(err.message);
        }
    };

    const clearFilters = () => {
        setFilters({});
    };

    // Cambiar página
    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            const activeFilters = Object.fromEntries(
                Object.entries(filters).filter(([_, value]) => value !== '')
            );
            fetchDatasetData(selectedDataset.id, activeFilters, page);
        }
    };

    // Ver detalles
    const handleShowDetails = (id) => {
        const prop = currentData.find(p => p.unique_identifier === id);
        setSelectedProperty(prop);
        setModalOpen(true);
    };

    // KPIs dinámicos
    const avgPrice = filteredData.length > 0
        ? filteredData.reduce((sum, p) => {
        const priceField = Object.keys(p).find(key =>
            key.toLowerCase().includes('precio') || key.toLowerCase().includes('price')
        );
        return sum + (priceField ? parseFloat(p[priceField]) || 0 : 0);
    }, 0) / filteredData.length
        : 0;

    const uniqueStates = selectedDataset
        ? new Set(filteredData.map(p => {
            const stateField = Object.keys(p).find(key =>
                key.toLowerCase().includes('estado') || key.toLowerCase().includes('state')
            );
            return stateField ? p[stateField] : null;
        }).filter(Boolean)).size
        : 0;

    // Callback después de exportar
    const handleExportComplete = () => {
        clearSelection();
        alert('PDF generado exitosamente');
    };

    const startIdx = (currentPage - 1) * rowsPerPage;
    const paginatedData = filteredData;

    return (
        <div className="page">
            <div className="container container--wide">
                <AppHero
                    title="Búsqueda de Bases de Datos"
                    subtitle="Explora, filtra y administra tus datos."
                >
                    <div className="app-hero__meta">
                        <span className="pill pill--muted">
                            Permisos: <strong>Ver / Exportar</strong>
                        </span>
                    </div>
                </AppHero>

                {error && (
                    <div className="callout callout--danger" style={{ marginBottom: '1rem' }}>
                        {error}
                    </div>
                )}

                <TableSelector
                    datasets={datasets}
                    selectedDataset={selectedDataset?.id}
                    onTableSelect={handleTableSelect}
                />

                {selectedDataset && (
                    <>
                        <SavedSearches
                            savedSearches={savedSearches}
                            onSave={handleSaveSearch}
                            onApply={handleApplySavedSearch}
                            onDelete={handleDeleteSavedSearch}
                        />

                        <PropertyFilters
                            filters={filters}
                            setFilters={setFilters}
                            onClear={clearFilters}
                            filterConfig={filterConfig}
                        />

                        <PropertyKPIs
                            totalRecords={totalRecords}
                            filteredRecords={filteredData.length}
                            avgPrice={avgPrice}
                            uniqueStates={uniqueStates}
                        />

                        <div style={{
                            marginBottom: '20px',
                            marginTop: '20px',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            gap: '10px',
                            alignItems: 'center',
                            maxWidth: '30%',
                            marginLeft: 'auto'
                        }}>
                            {getSelectedCount() > 0 && (
                                <span style={{ color: '#666', fontSize: '14px' }}>
                                    {getSelectedCount()} registro(s) seleccionado(s)
                                </span>
                            )}
                            <PDFExportButton
                                selectedIds={selectedIds}
                                allData={filteredData}
                                tableConfig={tableConfig}
                                onExportComplete={handleExportComplete}
                            />
                        </div>

                        {loading ? (
                            <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
                                <p>Cargando datos...</p>
                            </div>
                        ) : (
                            <PropertyTable
                                paginatedData={paginatedData}
                                onShowDetails={handleShowDetails}
                                currentPage={currentPage}
                                totalPages={totalPages}
                                rowsPerPage={rowsPerPage}
                                setRowsPerPage={setRowsPerPage}
                                onPageChange={handlePageChange}
                                startIdx={startIdx}
                                filteredRecords={totalRecords}
                                tableConfig={tableConfig}
                                selectedIds={selectedIds}
                                onToggleSelection={toggleSelection}
                                onToggleAllSelection={toggleAllSelection}
                            />
                        )}
                    </>
                )}

                <PropertyModal
                    isOpen={modalOpen}
                    property={selectedProperty}
                    onClose={() => setModalOpen(false)}
                    tableConfig={tableConfig}
                />
            </div>
        </div>
    );
};

export default Search;