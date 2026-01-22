import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHero from "../../components/Common/AppHero";
import FileUploader from "../../components/Admin/Import/FileUploader";
import SelectionMode from "../../components/Admin/Import/SelectionMode";
import DataTable from "../../components/Admin/Import/DataTable";
import ActionButtons from "../../components/Admin/Import/ActionButtons";

const Import = () => {
    const navigate = useNavigate();
    const [mode, setMode] = useState('all'); // Cambiado a 'all' por defecto
    const [selectedColumns, setSelectedColumns] = useState([]);
    const [fileData, setFileData] = useState(null);
    const [error, setError] = useState(null);

    // Efecto para seleccionar todas las columnas cuando el modo es 'all'
    useEffect(() => {
        if (mode === 'all' && fileData) {
            setSelectedColumns(fileData.columns);
        } else if (mode === 'columns') {
            setSelectedColumns([]);
        }
    }, [mode, fileData]);

    useEffect(() => {
        document.title = "Data Share - Dashboard Admin";
        document.body.setAttribute('data-page', 'excel-import-data-viewer'); 
        return () => document.body.removeAttribute('data-page');
    }, []);

    const handleFileLoad = (fileInfo) => {
        setFileData(fileInfo);
        // Si el modo es 'all', seleccionar todas las columnas automáticamente
        if (mode === 'all') {
            setSelectedColumns(fileInfo.columns);
        } else {
            setSelectedColumns([]);
        }
        setError(null);
        console.log('Archivo cargado:', fileInfo);
    };

    const handleError = (errorMessage) => {
        setError(errorMessage);
        console.error(errorMessage);
    };

    const handleModeChange = (newMode) => {
        setMode(newMode);
        // La lógica de selección se maneja en el useEffect
    };

    const handleColumnToggle = (column) => {
        // Solo permitir toggle si el modo es 'columns'
        if (mode !== 'columns') return;

        setSelectedColumns(prev =>
            prev.includes(column)
                ? prev.filter(c => c !== column)
                : [...prev, column]
        );
    };

    const handleCancel = () => {
        setSelectedColumns([]);
        setFileData(null);
        setError(null);
        setMode('all'); // Resetear a modo por defecto
        console.log('Cancelled');
    };

    const handleContinue = () => {
        if (selectedColumns.length === 0) {
            setError('Por favor selecciona al menos una columna');
            return;
        }

        const selectedData = fileData.data.map(row => {
            const filteredRow = {};
            selectedColumns.forEach(col => {
                filteredRow[col] = row[col];
            });
            return filteredRow;
        });

        // Navegar a la página de mapeo con los datos
        navigate('/admin/mapping', {
            state: {
                columns: selectedColumns,
                data: selectedData,
                fileName: fileData.fileName
            }
        });
    };

    const handleCloseViewer = () => {
        setFileData(null);
        setSelectedColumns([]);
        setError(null);
        setMode('all');
    };

    return (
        <div className="container container--wide">
            {/* Hero */}
            <AppHero
                title="Importar"
                subtitle="Sube, obtén una vista previa y selecciona exactamente los datos que necesitas."
            />

            {/* Card: File Uploader or Data Viewer */}
            <section className="card xls-visor" aria-label="Data viewer">
                {!fileData ? (
                    <FileUploader
                        onFileLoad={handleFileLoad}
                        onError={handleError}
                    />
                ) : (
                    <>
                        <div className="card__header xls-visor__header">
                            <div>
                                <h2 className="card__title">
                                    Data viewer
                                    {fileData.fileName && (
                                        <span style={{ fontWeight: 'normal', fontSize: '0.875rem', marginLeft: '0.5rem', opacity: 0.7 }}>
                                            ({fileData.fileName})
                                        </span>
                                    )}
                                </h2>
                                <div className="xls-visor__meta">
                                    {fileData.data.length} rows × {fileData.columns.length} columns
                                    {selectedColumns.length > 0 && (
                                        <span style={{ marginLeft: '1rem', color: 'var(--color-primary, #007bff)' }}>
                                            ({selectedColumns.length} seleccionada{selectedColumns.length !== 1 ? 's' : ''})
                                        </span>
                                    )}
                                </div>
                            </div>

                            <button
                                className="chip xls-visor__close"
                                type="button"
                                aria-label="Close viewer"
                                onClick={handleCloseViewer}
                            >
                                <span aria-hidden="true">×</span>
                            </button>
                        </div>

                        <div className="card__body">
                            {/* Selection mode */}
                            <SelectionMode
                                mode={mode}
                                onModeChange={handleModeChange}
                            />

                            {/* Desktop/Tablet: table */}
                            <DataTable
                                data={fileData.data}
                                columns={fileData.columns}
                                selectedColumns={selectedColumns}
                                onColumnToggle={handleColumnToggle}
                                mode={mode}
                            />

                            {/* Actions */}
                            <ActionButtons
                                onCancel={handleCancel}
                                onContinue={handleContinue}
                                selectedColumnsCount={selectedColumns.length}
                            />
                        </div>
                    </>
                )}
            </section>
        </div>
    );
};

export default Import;