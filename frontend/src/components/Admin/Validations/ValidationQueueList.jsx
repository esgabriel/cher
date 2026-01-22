import React from 'react';

const ValidationQueueList = ({ items, onSelect }) => {
    return (
        <section className="card av-queue" aria-label="Cola de validación">
            <div className="card__header av-queue__header">
                <div>
                    <h2 className="card__title">Cola de validación</h2>
                    <div className="av-help">Mostrando <strong>1–20</strong> de <strong>38</strong> solicitudes</div>
                </div>
                <div className="av-bulk" aria-label="Acciones en lote">
                    <button className="chip" type="button">Asignar</button>
                    <button className="chip" type="button">Marcar riesgo SLA</button>
                    <button className="chip" type="button">Exportar selección</button>
                    <button className="chip" type="button">Añadir nota interna</button>
                </div>
            </div>

            <div className="card__body">
                <div className="av-queue__list">
                    {items.map((item, index) => (
                        <div 
                            key={index} 
                            className={`doc av-request ${item.active ? 'is-active' : ''}`} 
                            onClick={() => onSelect(item)}
                            aria-label={`Solicitud ${item.id}`}
                        >
                            <div className="av-request__check">
                                <input className="table-check" type="checkbox" onClick={(e) => e.stopPropagation()} aria-label={`Seleccionar ${item.id}`} />
                            </div>
                            
                            <div className="doc__left">
                                <div className="doc__icon" aria-hidden="true">{item.iconType}</div>
                                <div className="av-request__text">
                                    <div className="doc__title">{item.id}</div>
                                    <div className="doc__meta">{item.user} · {item.email} · {item.time}</div>
                                    
                                    <div className="av-flags" aria-label="Indicadores de riesgo">
                                        {item.flags.map((flag, idx) => (
                                            <span key={idx} className={`pill ${flag.class}`}>{flag.label}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="doc__right">
                                <div className="av-badges">
                                    {item.badges.map((badge, idx) => (
                                        <span key={idx} className={`pill ${badge.class}`}>{badge.label}</span>
                                    ))}
                                </div>
                                <div className="av-rowActions">
                                    <button className="chip" type="button">Asignarme</button>
                                    <button className="chip" type="button">Abrir</button>
                                </div>
                                <div className="av-assignee">Asignado a: <strong>{item.assignee}</strong></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ValidationQueueList;