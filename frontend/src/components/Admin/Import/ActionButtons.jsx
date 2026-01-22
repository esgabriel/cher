import React from 'react';

const ActionButtons = ({ onCancel, onContinue, selectedColumnsCount }) => {
    return (
        <div className="xls-visor__actions">
            <button
                className="btn btn--secondary btn--fit xls-visor__cancel"
                type="button"
                onClick={onCancel}
            >
                Cancel
            </button>
            <button
                className="btn btn--fit xls-visor__continue"
                type="button"
                onClick={onContinue}
                disabled={selectedColumnsCount === 0}
                title={selectedColumnsCount === 0 ? 'Selecciona al menos una columna' : ''}
            >
                Continue to mapping <span aria-hidden="true">→</span>
            </button>
        </div>
    );
};

export default ActionButtons;