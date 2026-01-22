import React, { useRef } from 'react';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';

const FileUploader = ({ onFileLoad, onError }) => {
    const fileInputRef = useRef(null);

    // Función para convertir valores a formatos seguros para React
    const sanitizeValue = (value) => {
        if (value === null || value === undefined || value === '') {
            return '—';
        }

        // Si es una fecha (Date object)
        if (value instanceof Date) {
            return value.toISOString().split('T')[0] + ' ' + value.toTimeString().split(' ')[0];
        }

        // Si es un objeto, convertir a JSON string
        if (typeof value === 'object') {
            return JSON.stringify(value);
        }

        return value;
    };

    const sanitizeData = (data) => {
        return data.map(row => {
            const sanitizedRow = {};
            Object.keys(row).forEach(key => {
                sanitizedRow[key] = sanitizeValue(row[key]);
            });
            return sanitizedRow;
        });
    };

    const handleFileSelect = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const fileExtension = file.name.split('.').pop().toLowerCase();

        if (fileExtension === 'csv') {
            handleCSV(file);
        } else if (['xlsx', 'xls'].includes(fileExtension)) {
            handleExcel(file);
        } else {
            onError('Por favor selecciona un archivo CSV o Excel válido');
        }
    };

    const handleCSV = (file) => {
        Papa.parse(file, {
            header: true,
            dynamicTyping: false, // Cambiar a false para evitar conversiones automáticas
            skipEmptyLines: true,
            complete: (results) => {
                if (results.data && results.data.length > 0) {
                    const columns = Object.keys(results.data[0]);
                    const sanitizedData = sanitizeData(results.data);

                    onFileLoad({
                        data: sanitizedData,
                        columns: columns,
                        fileName: file.name
                    });
                } else {
                    onError('El archivo CSV está vacío o no tiene el formato correcto');
                }
            },
            error: (error) => {
                onError(`Error al leer el archivo CSV: ${error.message}`);
            }
        });
    };

    const handleExcel = (file) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, {
                    type: 'array',
                    cellDates: false, // No convertir a objetos Date
                    cellNF: false,
                    cellText: false
                });

                // Leer la primera hoja
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];

                // Convertir a JSON con valores raw
                const jsonData = XLSX.utils.sheet_to_json(worksheet, {
                    defval: '—',
                    raw: false, // Convertir todo a strings
                    dateNF: 'yyyy-mm-dd hh:mm:ss' // Formato de fecha
                });

                if (jsonData && jsonData.length > 0) {
                    const columns = Object.keys(jsonData[0]);
                    const sanitizedData = sanitizeData(jsonData);

                    onFileLoad({
                        data: sanitizedData,
                        columns: columns,
                        fileName: file.name,
                        sheetName: firstSheetName
                    });
                } else {
                    onError('El archivo Excel está vacío o no tiene datos');
                }
            } catch (error) {
                onError(`Error al leer el archivo Excel: ${error.message}`);
            }
        };

        reader.onerror = () => {
            onError('Error al leer el archivo');
        };

        reader.readAsArrayBuffer(file);
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            // Simular el evento de cambio
            const event = { target: { files: [file] } };
            handleFileSelect(event);
        }
    };

    return (
        <div
            className="card__body"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
        >
            <div className="callout xls-visor__mode" style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{ marginBottom: '1rem' }}>
                    <svg
                        className="icon"
                        style={{ width: '48px', height: '48px', margin: '0 auto', opacity: 0.5 }}
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <path
                            d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>

                <h3 className="card__title" style={{ marginBottom: '0.5rem' }}>
                    Sube tu archivo Excel o CSV
                </h3>

                <p style={{ marginBottom: '1.5rem', opacity: 0.7 }}>
                    Arrastra y suelta tu archivo aquí, o haz clic para seleccionar
                </p>

                <button
                    className="btn btn--primary"
                    type="button"
                    onClick={handleButtonClick}
                >
                    Seleccionar archivo
                </button>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                />

                <p style={{ marginTop: '1rem', fontSize: '0.875rem', opacity: 0.6 }}>
                    Formatos soportados: CSV, XLSX, XLS
                </p>
            </div>
        </div>
    );
};

export default FileUploader;