import React from 'react';

const DocumentsList = ({ uploads, issues, requirements }) => {
    return (
        <div className="card__body">
            
            {/* Document List */}
            <div className="doc-list">
                {(!uploads || uploads.length === 0) ? (
                    <div className="alert">
                        <span className="toast__icon">●</span>
                        <div style={{fontSize:'12px', color:'var(--muted)', fontWeight:800}}>
                            Aún no se han subido documentos.
                        </div>
                    </div>
                ) : (
                    uploads.map((u, i) => (
                        <div key={i} className="doc">
                            <div className="doc__left">
                                <div className="doc__icon">
                                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 3h7l3 3v15H7z"/><path d="M14 3v4h4"/></svg>
                                </div>
                                <div style={{minWidth:0}}>
                                    <div className="doc__title">{u.label}</div>
                                    <div className="doc__meta">{u.status === 'uploading' ? 'Subiendo…' : 'Listo'}</div>
                                </div>
                            </div>
                            <div className="doc__right">
                                <span className="pill pill--muted">{u.status.toUpperCase()}</span>
                                <div className="progress">
                                    <div className="progress__bar" style={{width: `${u.progress || 0}%`}}></div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Issues */}
            {issues && issues.length > 0 && (
                <div className="v-issues">
                    <div className="label" style={{margin:0}}>Problemas</div>
                    <div className="auth-feedback" style={{display:'grid'}}>
                        {issues.map((item, i) => (
                            <div key={i} className="alert alert--danger">
                                <span className="alert__icon">⚠️</span>
                                <div style={{fontSize:'12px', color:'var(--text)', fontWeight:800}}>{item.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DocumentsList;