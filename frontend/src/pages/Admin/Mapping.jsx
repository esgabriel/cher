import React, { useState, useEffect } from 'react';
import AppHero from "../../components/Common/AppHero";
import DatasetTypeSelector from "../../components/Admin/Import/DatasetTypeSelector";
import NewDatasetConfig from "../../components/Admin/Import/NewDatasetConfig";
import ExistingDatasetSelector from "../../components/Admin/Import/ExistingDatasetSelector";
import { useLocation, useNavigate } from 'react-router-dom';
import { datasetService, datasetDetailService } from '../../services/datasetService';

const Mapping = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [datasetType, setDatasetType] = useState(null); // 'new' o 'existing'
    const [datasets, setDatasets] = useState([]);
    const [selectedDataset, setSelectedDataset] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Datos del paso anterior
    const importData = location.state || {};
    const { columns = [], data = [], fileName = '' } = importData;

    useEffect(() => {
        if (!columns.length) {
            // Si no hay datos, redirigir al import
            navigate('/admin/import');
        }
    }, [columns, navigate]);

    useEffect(() => {
        if (datasetType === 'existing') {
            fetchDatasets();
        }
    }, [datasetType]);

    const fetchDatasets = async () => {
        setLoading(true);
        try {
            const result = await datasetService.getAll();
            if (result.success) {
                setDatasets(result.data || []);
                setError(null);
            }
        } catch (err) {
            setError(err.message);
            console.error('Error fetching datasets:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleNewDatasetSubmit = async (config) => {
        setLoading(true);
        setError(null);

        try {
            // Crear el dataset
            const datasetResult = await datasetService.create({
                name: config.datasetName,
                filename: fileName,
                records: data.length,
                fields_to_preview: config.columnMapping.map(m => m.mappedName)
            });

            if (!datasetResult.success) {
                throw new Error(datasetResult.message);
            }

            const datasetId = datasetResult.data.id;

            // Preparar los registros para insertar
            const records = data.map(row => {
                const detailInfo = {};
                config.columnMapping.forEach(mapping => {
                    detailInfo[mapping.mappedName] = row[mapping.originalName];
                });

                return {
                    dataset_id: datasetId,
                    unique_identifier: row[config.primaryKey],
                    detail_info: detailInfo
                };
            });

            // Insertar los registros
            const insertResult = await datasetDetailService.bulkInsert(records);

            if (!insertResult.success) {
                throw new Error(insertResult.message);
            }

            // Éxito
            alert(`Dataset creado exitosamente con ${insertResult.inserted || records.length} registros`);
            navigate('/admin/datasets');

        } catch (err) {
            setError(err.message);
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleExistingDatasetSubmit = async (config) => {
        setLoading(true);
        setError(null);

        try {
            // Preparar los registros para upsert
            const records = data.map(row => {
                const detailInfo = {};
                config.columnMapping.forEach(mapping => {
                    detailInfo[mapping.mappedName] = row[mapping.originalName];
                });

                return {
                    unique_identifier: row[config.primaryKey],
                    detail_info: detailInfo
                };
            });

            // Upsert los registros
            const result = await datasetDetailService.upsert(selectedDataset.id, records);

            if (!result.success) {
                throw new Error(result.message);
            }

            // Éxito
            const message = `Actualización completada:\n- ${result.inserted || 0} registros nuevos\n- ${result.updated || 0} registros actualizados`;
            alert(message);
            navigate('/admin/datasets');

        } catch (err) {
            setError(err.message);
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate('/admin/import');
    };

    return (
        <div className="container container--wide">
            <AppHero
                title="Mapeo de datos"
                subtitle={`${data.length} registros de ${fileName}`}
            />

            {error && (
                <div className="callout callout--danger" style={{ marginBottom: '1.5rem' }}>
                    {error}
                </div>
            )}

            <section className="card">
                <div className="card__body">
                    {!datasetType ? (
                        <DatasetTypeSelector onSelect={setDatasetType} />
                    ) : datasetType === 'new' ? (
                        <NewDatasetConfig
                            columns={columns}
                            onSubmit={handleNewDatasetSubmit}
                            onCancel={() => setDatasetType(null)}
                            loading={loading}
                        />
                    ) : (
                        <ExistingDatasetSelector
                            columns={columns}
                            datasets={datasets}
                            loading={loading}
                            selectedDataset={selectedDataset}
                            onDatasetSelect={setSelectedDataset}
                            onSubmit={handleExistingDatasetSubmit}
                            onCancel={() => setDatasetType(null)}
                        />
                    )}
                </div>
            </section>
        </div>
    );
};

export default Mapping;