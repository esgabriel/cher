import React from 'react';
import { Link } from 'react-router-dom';

const DataAccessSection = () => {
    return (
        <section className="adminov-section" aria-label="Datos y acceso">
            <div className="adminov-sectionhead">
                <h2 className="adminov-h2">Datos y acceso</h2>
            </div>

            <div className="adminov-grid3">
                <section className="card" aria-label="Conjuntos de datos">
                    <div className="card__header">
                        <h3 className="card__title">Conjuntos de datos</h3>
                        <div className="adminov-subtle">Inventario + uso</div>
                    </div>
                    <div className="card__body">
                        <ul className="adminov-lines">
                            <li>Total de datasets: <strong>18</strong></li>
                            <li>Más usado: <strong>Properties_2026_Q1.xlsx</strong></li>
                            <li>Advertencias de retención: <strong>2</strong></li>
                        </ul>
                        <Link className="btn btn--fit" to="/admin/datasets">Abrir Datasets</Link>
                    </div>
                </section>

                <section className="card" aria-label="Usuarios y roles">
                    <div className="card__header">
                        <h3 className="card__title">Usuarios y roles</h3>
                        <div className="adminov-subtle">Control de acceso</div>
                    </div>
                    <div className="card__body">
                        <ul className="adminov-lines">
                            <li>Usuarios totales: <strong>86</strong></li>
                            <li>Admins: <strong>4</strong></li>
                            <li>Invitaciones pendientes: <strong>3</strong></li>
                        </ul>
                        <Link className="btn btn--fit" to="/admin/users-roles">Abrir Usuarios y Roles</Link>
                    </div>
                </section>

                <section className="card" aria-label="Cumplimiento de políticas">
                    <div className="card__header">
                        <h3 className="card__title">Cumplimiento de políticas</h3>
                        <div className="adminov-subtle">Reglas de seguridad</div>
                    </div>
                    <div className="card__body">
                        <ul className="adminov-lines">
                            <li>Políticas activas: <strong>9</strong></li>
                            <li>Última actualización: <strong>Hace 3 días</strong></li>
                            <li>Denegaciones (7d): <strong>12</strong></li>
                        </ul>
                        <Link className="btn btn--fit" to="/admin/security-policies">Abrir Políticas de Seguridad</Link>
                    </div>
                </section>
            </div>

            <div className="adminov-footerNote">Última actualización: <strong>10:48 AM</strong> · Todas las acciones son registradas.</div>
        </section>
    );
};

export default DataAccessSection;