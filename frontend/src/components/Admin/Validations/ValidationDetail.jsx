import React from 'react';

import Stepper from '../../Common/Stepper';
import MetaGrid from '../../Common/MetaGrid';
import AuditList from '../../Common/AuditList';
import DocumentViewer from './DocumentViewer';
import DecisionPanel from './DecisionPanel';

const ValidationDetail = ({ caseId = 'VAL-10492' }) => {
    
    const applicantData = [
        { label: 'Nombre completo', value: 'Usuario 01 (ficticio)' },
        { label: 'Correo electrónico', value: 'u01@****.com' },
        { label: 'Teléfono', value: '+1 *** *** **42' },
        { label: 'País/Región', value: 'Ejemplo' },
        { label: 'Cuenta creada', value: '10 Dic, 2025' },
        { label: 'Rol solicitado', value: 'Usuario' },
        { label: 'Intentos previos', value: '0' },
    ];

    const verificationSteps = [
        { label: 'Envío recibido', status: 'done', hint: 'Archivos subidos y vinculados a la solicitud.' },
        { label: 'Revisión de calidad del documento', status: 'active', hint: 'Brillo detectado en foto de ID.' },
        { label: 'Coincidencia de identidad', status: 'pending', hint: 'Comparación automatizada pendiente.' },
        { label: 'Verificación de dirección (opcional)', status: 'pending', hint: 'Requerido para algunas regiones.' },
        { label: 'Decisión final', status: 'pending', hint: 'Aprobar, rechazar o solicitar información.' },
    ];

    const automatedSignals = [
        { label: 'Coincidencia facial', value: 'Revisar' },
        { label: 'Coincidencia de nombre', value: 'Aprobado' },
        { label: 'Coincidencia fecha nac.', value: 'Faltante' },
        { label: 'Detección de duplicados', value: 'Posible duplicado' },
        { label: 'Riesgo del dispositivo', value: 'Medio' },
    ];

    const internalNotes = [
        { 
            title: 'Admin 01', 
            meta: '21 Dic · 12:41 — Brillo detectado en el frente del ID. Solicitar reenvío si la confianza de coincidencia sigue baja.',
            icon: <span className="alert__dot"></span> 
        },
        { 
            title: 'Admin 02', 
            meta: '21 Dic · 10:15 — Sin señales de duplicado aún. Continuar revisión.',
            icon: <span className="alert__dot"></span>
        }
    ];

    const auditLog = [
        { title: 'Enviado', meta: '12:00 — Archivos subidos', icon: <span className="alert__dot"></span> },
        { title: 'Asignado a Admin 01', meta: '12:05 — Propiedad establecida', icon: <span className="alert__dot"></span> },
        { title: 'Documento abierto', meta: '12:10 — Documento de identidad visto', icon: <span className="alert__dot"></span> },
        { title: 'Decisión registrada', meta: 'Pendiente', icon: <span className="alert__dot"></span> },
    ];

    return (
        <section className="av-detail" aria-label="Detalle de validación">
            
            {/* Detail header + actions */}
            <section className="card" aria-label="Solicitud seleccionada">
                <div className="card__header av-detail__header">
                    <div>
                        <h2 className="card__title">Solicitud {caseId}</h2>
                        <div className="av-help">
                            Enviado <strong>21 Dic, 2025</strong> · Usuario: <strong>Usuario 01</strong> · Estado: <strong>En revisión</strong> · Asignado a: <strong>Admin 01</strong>
                        </div>
                    </div>

                    <div className="av-detail__actions" aria-label="Acciones de decisión">
                        <div className="av-detail__row">
                            <button className="btn btn--fit" type="button">Aprobar</button>
                            <button className="btn btn--secondary btn--fit" type="button">Rechazar</button>
                        </div>
                        <div className="av-detail__row">
                            <button className="btn btn--secondary btn--fit" type="button">Solicitar info</button>
                            <button className="btn btn--secondary btn--fit" type="button">Escalar</button>
                            <button className="btn btn--secondary btn--fit" type="button">Poner en espera</button>
                        </div>
                    </div>
                </div>

                <div className="card__body">
                    <div className="callout" role="note">
                        <span className="callout__icon" aria-hidden="true">
                            <svg className="icon" viewBox="0 0 24 24" fill="none">
                                <path d="M12 22s8-4 8-10V6l-8-4-8 4v6c0 6 8 10 8 10Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                            </svg>
                        </span>
                        <div className="callout__desc">
                            <div className="callout__title">Flujo de trabajo protegido por auditoría</div>
                            Todas las acciones son registradas. Los campos sensibles pueden estar enmascarados.
                        </div>
                    </div>
                </div>
            </section>

            {/* Applicant summary */}
            <section className="card" aria-label="Resumen del solicitante">
                <div className="card__header">
                    <h3 className="card__title">Resumen del solicitante</h3>
                </div>
                <div className="card__body">
                    <MetaGrid items={applicantData} />
                </div>
            </section>

            {/* Verification checklist */}
            <section className="card" aria-label="Lista de verificación">
                <div className="card__header">
                    <h3 className="card__title">Lista de verificación</h3>
                </div>
                <div className="card__body">
                    <Stepper steps={verificationSteps} />
                </div>
            </section>

            {/* Documents viewer */}
            <DocumentViewer />

            {/* Automated signals */}
            <section className="card" aria-label="Señales automatizadas">
                <div className="card__header av-sig__header">
                    <h3 className="card__title">Señales automatizadas</h3>
                    <button className="btn btn--secondary btn--fit" type="button">Ver evidencia</button>
                </div>
                <div className="card__body">
                    <MetaGrid items={automatedSignals} />
                </div>
            </section>

            {/* Admin decision */}
            <DecisionPanel />

            {/* Internal notes */}
            <section className="card" aria-label="Notas internas">
                <div className="card__header av-notes__header">
                    <h3 className="card__title">Notas internas</h3>
                </div>

                <div className="card__body">
                    <AuditList items={internalNotes} />

                    <div className="av-noteInput">
                        <label className="label" htmlFor="addNote">Agregar nota interna</label>
                        <input id="addNote" className="input input--sm" type="text" placeholder="Agregar nota interna…" />
                        <div className="av-noteActions">
                            <button className="btn btn--secondary btn--fit" type="button">Publicar nota</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Audit trail */}
            <section className="card" aria-label="Rastro de auditoría">
                <div className="card__header">
                    <h3 className="card__title">Rastro de auditoría</h3>
                </div>
                <div className="card__body">
                    <AuditList items={auditLog} />

                    <div className="av-auditLink">
                        <a className="link link--strong" href="/admin/audit-log">Abrir vista de auditoría completa →</a>
                    </div>
                </div>
            </section>

        </section>
    );
};

export default ValidationDetail;