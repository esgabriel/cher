import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../../Common/Card';

const PolicyChangelog = ({ changes }) => {
    return (
        <Card className="policies-changelog" title="Cambios recientes en políticas">
            <ul className="audit-list" aria-label="Lista de cambios recientes">
                {changes.map((item, idx) => (
                    <li key={idx} className="audit-item">
                        <div className="audit-item__title">{item.title}</div>
                        <div className="audit-item__meta">{item.meta}</div>
                    </li>
                ))}
            </ul>
            <div className="pol-actions">
                <Link className="link link--strong" to="/admin/audit-log">
                    Ver registro de auditoría completo →
                </Link>
            </div>
        </Card>
    );
};

export default PolicyChangelog;