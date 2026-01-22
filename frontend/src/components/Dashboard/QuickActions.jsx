import React from 'react';
import Card from '../Common/Card';

const QuickActions = () => {
    return (
        <Card title="Acciones rápidas" className="dash-card">
            <div className="dash-actions" role="group" aria-label="Botones de acciones rápidas">
                <button className="btn btn--fit dash-action dash-action--primary" type="button">Nueva búsqueda</button>
                <button className="btn btn--secondary btn--fit dash-action" type="button">Exportar</button>
            </div>
        </Card>
    );
};

export default QuickActions;