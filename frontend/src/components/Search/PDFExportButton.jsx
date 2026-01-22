import React from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const PDFExportButton = ({
                             selectedIds,
                             allData,
                             tableConfig,
                             onExportComplete
                         }) => {
    const formatValue = (value, column) => {
        if (value === null || value === undefined) return '-';

        if (column.format && typeof column.format === 'function') {
            return column.format(value);
        }

        switch (column.type) {
            case 'currency':
                return `$${value.toLocaleString()}`;
            case 'number':
                return value.toLocaleString();
            default:
                return String(value);
        }
    };

    const exportToPDF = async () => {
        if (selectedIds.size === 0) {
            alert('Por favor, selecciona al menos un registro para exportar.');
            return;
        }

        const pdf = new jsPDF('p', 'mm', 'a4');
        const primaryKey = tableConfig.primaryKey;
        const pageWidth = pdf.internal.pageSize.width;
        const pageHeight = pdf.internal.pageSize.height;
        const margin = 14;
        const contentWidth = pageWidth - (margin * 2);

        // Filtrar solo los registros seleccionados
        const selectedRecords = allData.filter(record =>
            selectedIds.has(record[primaryKey])
        );

        for (let index = 0; index < selectedRecords.length; index++) {
            const record = selectedRecords[index];

            if (index > 0) {
                pdf.addPage();
            }

            let yPosition = 20;

            // Título de la página
            pdf.setFontSize(18);
            pdf.setFont('helvetica', 'bold');
            pdf.setTextColor(40, 40, 40);
            pdf.text('Detalle del registro', margin, yPosition);
            yPosition += 7;

            // Número de registro
            pdf.setFontSize(10);
            pdf.setFont('helvetica', 'normal');
            pdf.setTextColor(100, 100, 100);
            pdf.text(`Registro ${index + 1} de ${selectedRecords.length}`, margin, yPosition);
            yPosition += 5;

            // Línea separadora
            pdf.setDrawColor(200, 200, 200);
            pdf.line(margin, yPosition, pageWidth - margin, yPosition);
            yPosition += 10;

            // Recorrer todas las columnas y mostrar la información
            for (const column of tableConfig.columns) {
                // Manejar fotografías por separado
                if (column.key === 'fotografia') {
                    const imageUrls = record[column.key] ? record[column.key].split(',') : [];

                    if (imageUrls.length > 0) {
                        // Campo label en negritas
                        pdf.setFontSize(10);
                        pdf.setFont('helvetica', 'bold');
                        pdf.setTextColor(40, 40, 40);
                        pdf.text(`${column.label}:`, margin, yPosition);
                        yPosition += 6;

                        // Agregar imágenes
                        let imagesProcessed = 0;
                        for (const url of imageUrls) {
                            if (yPosition > pageHeight - 80) {
                                pdf.addPage();
                                yPosition = 20;
                            }

                            try {
                                // Cargar imagen
                                const img = await loadImage(url.trim());
                                const imgWidth = 60;
                                const imgHeight = 45;

                                pdf.addImage(img, 'JPEG', margin + 5, yPosition, imgWidth, imgHeight);
                                yPosition += imgHeight + 5;
                                imagesProcessed++;

                                if (imagesProcessed >= 4) break; // Máximo 4 imágenes
                            } catch (error) {
                                console.error('Error cargando imagen:', error);
                                pdf.setFont('helvetica', 'normal');
                                pdf.setFontSize(9);
                                pdf.setTextColor(150, 150, 150);
                                pdf.text('(Imagen no disponible)', margin + 5, yPosition);
                                yPosition += 6;
                            }
                        }
                        yPosition += 5;
                    }
                    continue;
                }

                // Verificar si necesitamos nueva página
                if (yPosition > pageHeight - 30) {
                    pdf.addPage();
                    yPosition = 20;
                }

                // Campo label en negritas
                pdf.setFontSize(10);
                pdf.setFont('helvetica', 'bold');
                pdf.setTextColor(40, 40, 40);
                const label = `${column.label}:`;
                pdf.text(label, margin, yPosition);

                // Valor del campo
                const value = formatValue(record[column.key], column);
                pdf.setFont('helvetica', 'normal');

                // Resaltar precios en verde
                if (column.type === 'currency') {
                    pdf.setTextColor(22, 163, 74);
                } else {
                    pdf.setTextColor(60, 60, 60);
                }

                // Calcular posición del valor (después del label)
                const labelWidth = pdf.getTextWidth(label);
                const valueX = margin + labelWidth + 2;

                // Si el valor es muy largo, dividirlo en líneas
                const maxValueWidth = contentWidth - labelWidth - 2;
                const lines = pdf.splitTextToSize(value, maxValueWidth);

                pdf.text(lines, valueX, yPosition);
                yPosition += (lines.length * 5) + 3;
            }

            // Footer con número de página
            pdf.setFontSize(8);
            pdf.setTextColor(150);
            pdf.text(
                `Página ${index + 1}`,
                pageWidth / 2,
                pageHeight - 10,
                { align: 'center' }
            );
        }

        // Guardar el PDF
        const fileName = `registros_${new Date().toISOString().split('T')[0]}.pdf`;
        pdf.save(fileName);

        // Callback opcional después de exportar
        if (onExportComplete) {
            onExportComplete();
        }
    };

    // Función auxiliar para cargar imágenes
    const loadImage = (url) => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = url;
        });
    };

    return (
        <button
            className="btn btn--primary"
            onClick={exportToPDF}
            disabled={selectedIds.size === 0}
            style={{
                opacity: selectedIds.size === 0 ? 0.5 : 1,
                cursor: selectedIds.size === 0 ? 'not-allowed' : 'pointer'
            }}
        >
            <span>📄</span>
            Exportar a PDF ({selectedIds.size})
        </button>
    );
};

export default PDFExportButton;