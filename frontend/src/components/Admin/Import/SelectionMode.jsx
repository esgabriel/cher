import React from 'react';

const SelectionMode = ({ mode, onModeChange }) => {
    return (
        <div className="callout xls-visor__mode" role="group" aria-label="Selection mode">
            <div className="xls-visor__mode-left">
                <div className="xls-visor__mode-title">Modo de selección:</div>
                <div className="xls-visor__mode-options">
                    <label className="check xls-visor__opt">
                        <input
                            className="check__input"
                            type="radio"
                            name="mode"
                            checked={mode === 'all'}
                            onChange={() => onModeChange('all')}
                        />
                        <span className="check__text">Todas las columnas</span>
                    </label>

                    <label className="check xls-visor__opt">
                        <input
                            className="check__input"
                            type="radio"
                            name="mode"
                            checked={mode === 'columns'}
                            onChange={() => onModeChange('columns')}
                        />
                        <span className="check__text">Seleccionar columnas</span>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default SelectionMode;