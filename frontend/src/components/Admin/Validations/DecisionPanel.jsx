import React from 'react';

const DecisionPanel = () => {
    return (
        <section className="card" aria-label="Decisión del administrador">
            <div className="card__header">
                <h3 className="card__title">Decisión</h3>
            </div>
            <div className="card__body">
                
                <div className="av-block" aria-label="Formulario de aprobación">
                    <div className="av-block__title">Aprobar</div>
                    <div className="checks">
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">Confirmar identidad verificada</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" />
                            <span className="check__text">Habilitar acceso a módulos de procesamiento</span>
                        </label>
                    </div>

                    <div className="av-formRow">
                        <label className="label" htmlFor="apNotes">Notas (internas)</label>
                        <input id="apNotes" className="input input--sm" type="text" placeholder="Notas opcionales…" />
                    </div>

                    <div className="av-block__actions">
                        <button className="btn btn--fit" type="button">Confirmar aprobación</button>
                    </div>
                </div>

                <div className="av-block" aria-label="Formulario de rechazo">
                    <div className="av-block__title">Rechazar</div>

                    <div className="av-formGrid">
                        <div>
                            <label className="label" htmlFor="rejReason">Razón</label>
                            <select id="rejReason" className="input input--sm" defaultValue="Documento ilegible">
                                <option>Documento ilegible</option>
                                <option>Documento vencido</option>
                                <option>Nombre no coincide</option>
                                <option>Sospecha de manipulación</option>
                                <option>Identidad duplicada</option>
                                <option>Otro</option>
                            </select>
                        </div>

                        <div>
                            <label className="label" htmlFor="rejNotes">Notas de admin (internas)</label>
                            <input id="rejNotes" className="input input--sm" type="text" placeholder="Agregar detalles internos…" />
                        </div>
                    </div>

                    <label className="check" style={{marginTop: '10px'}}>
                        <input className="check__input" type="checkbox" defaultChecked />
                        <span className="check__text">Permitir reenvío</span>
                    </label>

                    <div className="av-block__actions">
                        <button className="btn btn--secondary btn--fit" type="button">Confirmar rechazo</button>
                    </div>
                </div>

                <div className="av-block" aria-label="Formulario de solicitud de información">
                    <div className="av-block__title">Solicitar información</div>

                    <div className="checks">
                        <label className="check">
                            <input className="check__input" type="checkbox" defaultChecked />
                            <span className="check__text">Subir foto de ID más clara</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" />
                            <span className="check__text">Subir comprobante de domicilio</span>
                        </label>
                        <label className="check">
                            <input className="check__input" type="checkbox" />
                            <span className="check__text">Proporcionar campo faltante</span>
                        </label>
                    </div>

                    <div className="av-formRow">
                        <label className="label" htmlFor="msgUser">Mensaje al usuario</label>
                        <input
                            id="msgUser"
                            className="input input--sm"
                            type="text"
                            defaultValue="Por favor, suba una foto de identificación más clara y confirme los detalles faltantes."
                        />
                        <div className="form-help">El usuario será notificado. El evento será auditado.</div>
                    </div>

                    <div className="av-block__actions">
                        <button className="btn btn--secondary btn--fit" type="button">Enviar solicitud</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DecisionPanel;