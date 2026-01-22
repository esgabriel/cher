import React from 'react';
import MetaGrid from '../../Common/MetaGrid';
import Callout from '../../Common/Callout';

const SelectedUserDetails = ({ user, onEditClick }) => {
    
    if (!user) {
        return (
            <div className="card empty-panel">
                <div className="empty-panel__content">
                    <div className="empty-panel__icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                            <path d="M16 11l2 2 4-4" strokeOpacity="0.5" strokeDasharray="4 4"></path>
                        </svg>
                    </div>
                    <h3 className="empty-panel__title">Ningún usuario seleccionado</h3>
                    <p className="empty-panel__text">
                        Selecciona un usuario de la lista para ver sus detalles, historial y opciones de gestión.
                    </p>
                </div>
            </div>
        );
    }

    const getStatusClass = (u) => {
        if (u.deleted_at) return 'pill--error';

        switch(u.is_validated) {
            case 'approved': return 'pill--ok';
            case 'pending_start': 
            case 'uploading':
            case 'processing': return 'pill--warn';
            case 'rejected': return 'pill--error';
            default: return 'pill--neutral';
        }
    };

    const translateStatus = (u) => {
        if (u.deleted_at) return 'Desactivado';
        
        const map = {
            'pending_start': 'Pendiente',
            'uploading': 'Subiendo Docs',
            'processing': 'Procesando',
            'rejected': 'Rechazado',
            'approved': 'Activo'
        };
        return map[u.is_validated] || u.is_validated;
    };

    const formatLastAccess = (timestamp) => {
        if (!timestamp) return 'Nunca';
        return new Date(timestamp * 1000).toLocaleString();
    };

    const userDetails = [
        { label: 'Nombre', value: <strong>{user.name}</strong> },
        { label: 'Rol', value: user.role === 'admin' ? 'Administrador' : 'Usuario' },
        { label: 'Email', value: user.email },
        { 
            label: 'Estado', 
            value: <span className={`pill ${getStatusClass(user)}`}>{translateStatus(user)}</span> 
        },
        { label: 'MFA (Política)', value: user.mfa_enabled ? 'Habilitado' : 'No requerido' },
        { label: 'Último acceso', value: formatLastAccess(user.last_activity) },
        { label: 'ID Sistema', value: `#${user.id}` },
    ];

    return (
        <aside className="card ur-right" aria-label="Usuario seleccionado">
            <div className="card__header">
                <h2 className="card__title">Usuario seleccionado</h2>
                <div className="form-help">Información en tiempo real</div>
            </div>

            <div className="card__body">
                <MetaGrid items={userDetails} />

                <div className="ur-actions" aria-label="Acciones de usuario" style={{display:'flex', flexDirection:'column', gap:'8px', marginTop:'20px'}}>
                    <button 
                        className="btn btn--secondary" 
                        type="button"
                        onClick={onEditClick}
                    >
                        Editar datos del usuario
                    </button>
                    <button className="btn btn--secondary" type="button">Ver log de auditoría</button>
                    <button className="btn btn--secondary" type="button">Restablecer contraseña</button>
                    
                    <button className="btn btn--secondary" type="button" style={{color: user.deleted_at ? 'var(--success)' : 'var(--danger)'}}>
                        {user.deleted_at ? 'Reactivar usuario (Restaurar)' : 'Desactivar usuario'}
                    </button>
                </div>

                <div style={{marginTop: '20px'}}>
                    <Callout 
                        title={`Permisos: ${user.role}`}
                        extraClass="ur-perms"
                        description={
                            <ul className="ur-perms__list" style={{paddingLeft:'20px', margin:'8px 0 0 0', fontSize:'0.85rem', color:'var(--text-muted)'}}>
                                {user.role === 'admin' ? (
                                    <>
                                        <li>Acceso total al sistema y configuración</li>
                                        <li>Gestión de usuarios y roles (CRUD)</li>
                                        <li>Ver logs de auditoría completos</li>
                                    </>
                                ) : (
                                    <>
                                        <li>Acceso al dashboard personal</li>
                                        <li>Consulta de datasets asignados</li>
                                        <li>Exportación de datos (según límites)</li>
                                    </>
                                )}
                            </ul>
                        }
                    />
                </div>
            </div>
        </aside>
    );
};

export default SelectedUserDetails;