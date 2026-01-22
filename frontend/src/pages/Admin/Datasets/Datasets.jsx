import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import AppHero from '../../../components/Common/AppHero';
import StatsRow from '../../../components/Common/StatsRow';
import PageActions from '../../../components/Common/PageActions';
import DatasetsFilters from '../../../components/Admin/Datasets/DatasetsFilters';
import DatasetsTable from '../../../components/Admin/Datasets/DatasetsTable';
import DatasetsDetails from '../../../components/Admin/Datasets/DatasetsDetails';
import { datasetService } from '../../../services/datasetService';

const Datasets = () => {
    const navigate = useNavigate();
    const [datasets, setDatasets] = useState([]);
    const [filteredDatasets, setFilteredDatasets] = useState([]);
    const [selectedDataset, setSelectedDataset] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        search: '',
        status: 'All',
        pii: 'All',
        owner: 'All owners'
    });

    // KPIs calculados dinámicamente
    const [kpis, setKpis] = useState([
        { label: 'Total de Datasets', value: '0', color: 'blue' },
        { label: 'Registros Totales', value: '0', color: 'purple' },
        { label: 'Activos', value: '0', color: 'green' },
        { label: 'Última Actualización', value: 'Hoy', color: 'orange' }
    ]);

    useEffect(() => {
        document.title = 'Data Share – Conjuntos de datos';
        document.body.setAttribute('data-page', 'admin-datasets');
        return () => document.body.removeAttribute('data-page');
    }, []);

    useEffect(() => {
        fetchDatasets();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [filters, datasets]);

    useEffect(() => {
        calculateKPIs();
    }, [datasets]);

    const fetchDatasets = async () => {
        setLoading(true);
        try {
            const result = await datasetService.getAll();
            if (result.success) {
                const datasetsData = result.data || [];
                setDatasets(datasetsData);
                setFilteredDatasets(datasetsData);

                // Seleccionar el primero por defecto si existe
                if (datasetsData.length > 0) {
                    setSelectedDataset(datasetsData[0]);
                }

                setError(null);
            }
        } catch (err) {
            setError(err.message);
            console.error('Error fetching datasets:', err);
        } finally {
            setLoading(false);
        }
    };

    const calculateKPIs = () => {
        const totalDatasets = datasets.length;
        const totalRecords = datasets.reduce((sum, ds) => sum + (ds.records || 0), 0);

        // Última actualización
        let lastUpdate = 'Sin datos';
        if (datasets.length > 0) {
            const dates = datasets.map(ds => new Date(ds.updated_at || ds.created_at));
            const mostRecent = new Date(Math.max(...dates));
            const today = new Date();
            const diffDays = Math.floor((today - mostRecent) / (1000 * 60 * 60 * 24));

            if (diffDays === 0) lastUpdate = 'Hoy';
            else if (diffDays === 1) lastUpdate = 'Ayer';
            else if (diffDays < 7) lastUpdate = `Hace ${diffDays} días`;
            else lastUpdate = mostRecent.toLocaleDateString('es-MX', { month: 'short', day: 'numeric' });
        }

        setKpis([
            {
                label: 'Total de Datasets',
                value: totalDatasets.toString(),
                color: 'blue',
                icon: '📊'
            },
            {
                label: 'Registros Totales',
                value: totalRecords.toLocaleString('es-MX'),
                color: 'purple',
                icon: '📈'
            },
            {
                label: 'Activos',
                value: totalDatasets.toString(),
                color: 'green',
                icon: '✓'
            },
            {
                label: 'Última Actualización',
                value: lastUpdate,
                color: 'orange',
                icon: '🕒'
            }
        ]);
    };

    const applyFilters = () => {
        let filtered = [...datasets];

        // Filtro de búsqueda
        if (filters.search.trim()) {
            const searchLower = filters.search.toLowerCase();
            filtered = filtered.filter(ds =>
                ds.name.toLowerCase().includes(searchLower) ||
                ds.filename?.toLowerCase().includes(searchLower)
            );
        }

        // Otros filtros se pueden agregar aquí cuando tengas más campos
        // Por ejemplo: status, pii, owner

        setFilteredDatasets(filtered);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    const handleDelete = async (id, name) => {
        if (!window.confirm(`¿Estás seguro de eliminar el dataset "${name}"? Esta acción no se puede deshacer.`)) {
            return;
        }

        try {
            const result = await datasetService.delete(id);
            if (result.success) {
                alert('Dataset eliminado exitosamente');
                fetchDatasets(); // Recargar la lista
                if (selectedDataset?.id === id) {
                    setSelectedDataset(null);
                }
            }
        } catch (err) {
            alert(err.message);
        }
    };

    const handleImport = () => {
        navigate('/admin/import');
    };

    const handleNewDataset = () => {
        navigate('/admin/import');
    };

    const handleUpdate = () => {
        if (selectedDataset) {
            navigate('/admin/import', {
                state: { updateDatasetId: selectedDataset.id }
            });
        } else {
            alert('Selecciona un dataset para actualizar');
        }
    };

    const handleViewDetails = (datasetId) => {
        navigate(`/admin/datasets/${datasetId}`);
    };

    return (
        <div className="page page--admin-datasets">
            <div className="container container--wide">

                {/* Hero */}
                <AppHero
                    title="Conjuntos de datos"
                    subtitle="Centralice el acceso a los conjuntos de datos, la retención y la visibilidad de esquemas."
                    className="reports-hero"
                    innerClassName="reports-hero__inner"
                />

                {/* Board */}
                <section className="datasets-board" aria-label="Tablero de administración de conjuntos de datos">

                    {/* Error */}
                    {error && (
                        <div className="callout callout--danger" style={{ marginBottom: '1rem' }}>
                            {error}
                        </div>
                    )}

                    {/* Actions strip */}
                    <div className="callout batches-strip" role="note" aria-label="Acciones">
                        <PageActions>
                            <button
                                className="btn btn--fit"
                                type="button"
                                onClick={handleNewDataset}
                            >
                                Nuevo conjunto de datos
                            </button>
                            <button
                                className="btn btn--secondary btn--fit"
                                type="button"
                                onClick={handleImport}
                            >
                                Importar
                            </button>
                            <button
                                className="btn btn--secondary btn--fit"
                                type="button"
                                onClick={handleUpdate}
                                disabled={!selectedDataset}
                            >
                                Actualizar
                            </button>
                        </PageActions>
                    </div>

                    {/* Filters */}
                    <DatasetsFilters
                        filters={filters}
                        onChange={handleFilterChange}
                    />

                    {/* KPIs */}
                    <StatsRow items={kpis} wrapperClass="datasets-kpis" />

                    {/* Loading */}
                    {loading ? (
                        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
                            <p>Cargando datasets...</p>
                        </div>
                    ) : filteredDatasets.length === 0 ? (
                        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
                            {datasets.length === 0 ? (
                                <>
                                    <h3 style={{ marginBottom: '1rem' }}>No hay datasets</h3>
                                    <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>
                                        Comienza importando tu primer archivo
                                    </p>
                                    <button
                                        className="btn btn--primary"
                                        onClick={handleImport}
                                    >
                                        Importar archivo
                                    </button>
                                </>
                            ) : (
                                <>
                                    <p style={{ opacity: 0.7 }}>
                                        No se encontraron datasets con los filtros aplicados
                                    </p>
                                    <button
                                        className="btn btn--secondary"
                                        style={{ marginTop: '1rem' }}
                                        onClick={() => setFilters({
                                            search: '',
                                            status: 'All',
                                            pii: 'All',
                                            owner: 'All owners'
                                        })}
                                    >
                                        Limpiar filtros
                                    </button>
                                </>
                            )}
                        </div>
                    ) : (
                        <section className="datasets-main" aria-label="Tabla de conjuntos de datos y detalles">
                            <DatasetsTable
                                datasets={filteredDatasets}
                                onSelect={setSelectedDataset}
                                selectedId={selectedDataset?.id}
                                onDelete={handleDelete}
                                onView={handleViewDetails}
                                totalCount={datasets.length}
                            />

                            <DatasetsDetails
                                dataset={selectedDataset}
                                onClose={() => setSelectedDataset(null)}
                                onView={handleViewDetails}
                                onUpdate={handleUpdate}
                            />
                        </section>
                    )}

                </section>
            </div>
        </div>
    );
};

export default Datasets;