import React, { useState } from 'react';

const DocumentViewer = () => {
    const [activeTab, setActiveTab] = useState('id');

    return (
        <section className="card" aria-label="Visor de documentos">
            <div className="card__header av-viewer__header">
                <h3 className="card__title">Visor de documentos</h3>
                <div className="av-viewer__tabs" aria-label="Pestañas de documentos">
                    <button 
                        className={`chip ${activeTab === 'id' ? 'chip--off' : ''}`} 
                        type="button"
                        onClick={() => setActiveTab('id')}
                        aria-disabled={activeTab === 'id'}
                    >
                        Documento de identidad
                    </button>
                    <button className="chip" type="button" onClick={() => setActiveTab('poa')}>Comprobante de domicilio</button>
                    <button className="chip" type="button" onClick={() => setActiveTab('selfie')}>Selfie</button>
                    <button className="chip" type="button">Otro</button>
                </div>
            </div>

            <div className="card__body">
                <div className="av-viewer__frame" role="region" aria-label="Vista previa segura">
                    Vista previa del documento (soporta enmascarado/redacción)
                </div>

                <div className="av-viewer__controls" aria-label="Controles del visor">
                    <button className="chip" type="button">Zoom</button>
                    <button className="chip" type="button">Rotar</button>
                    <button className="chip" type="button">Superposición de redacción</button>
                    <button className="chip" type="button">Descargar original</button>
                </div>

                <div className="av-viewer__quality" aria-label="Indicadores de calidad">
                    <span className="pill pill--ok">Claridad: Buena</span>
                    <span className="pill pill--neutral">Vencimiento: Válido</span>
                    <span className="pill pill--neutral">Adulteración: Ninguna</span>
                </div>
            </div>
        </section>
    );
};

export default DocumentViewer;