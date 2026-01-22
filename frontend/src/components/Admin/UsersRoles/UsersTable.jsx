import React from 'react';
import TablePagination from '../../Common/TablePagination';

const UsersTable = ({ users, onSelectUser }) => {
    
    const getStatusClass = (user) => {
        if (user.deleted_at) return 'pill--error'; 

        switch(user.is_validated) {
            case 'approved': return 'pill--ok';
            case 'pending_start': 
            case 'uploading':
            case 'processing': return 'pill--warn';
            case 'rejected': return 'pill--error';
            default: return 'pill--neutral';
        }
    };

    const translateStatus = (user) => {
        if (user.deleted_at) return 'Desactivado';

        const map = {
            'pending_start': 'Pendiente',
            'uploading': 'Subiendo Docs',
            'processing': 'Procesando',
            'in_review': 'En Revisión',
            'rejected': 'Rechazado',
            'approved': 'Activo'
        };
        return map[user.is_validated] || user.is_validated;
    };

    const formatDate = (dateString) => {
        if (!dateString) return '—';
        return new Date(dateString).toLocaleDateString();
    };

    const formatDateTime = (timestamp) => {
        if (!timestamp) return '—';
        return new Date(timestamp * 1000).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' });
    };

    return (
        <div className="ur-left">
            <div className="table-scroll" role="region" aria-label="Tabla de usuarios">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Usuario</th>
                            <th>Email</th>
                            <th>Rol</th>
                            <th>Estado</th>
                            <th>MFA</th> 
                            <th>Último acceso</th>
                            <th>Creado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td><strong>{user.name}</strong></td>
                                <td>{user.email}</td>
                                <td>{user.role === 'admin' ? 'Administrador' : 'Usuario'}</td>
                                <td>
                                    <span className={`pill ${getStatusClass(user)}`}>
                                        {translateStatus(user)}
                                    </span>
                                </td>
                                
                                <td>
                                    {user.mfa_enabled ? (
                                        <span style={{color: 'var(--success)', fontWeight: 500}}>Habilitado</span>
                                    ) : (
                                        <span style={{color: 'var(--text-muted)'}}>—</span>
                                    )}
                                </td>

                                <td>{formatDateTime(user.last_activity)}</td>
                                
                                <td>{formatDate(user.created_at)}</td>
                                <td>
                                    <button 
                                        className="link link--strong" 
                                        onClick={() => onSelectUser(user)}
                                        style={{background:'none', border:'none', padding:0, cursor:'pointer'}}
                                    >
                                        Gestionar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <TablePagination 
                infoText={<>Mostrando <strong>{users.length}</strong> usuarios</>}
                onPrev={() => {}}
                onNext={() => {}}
            />
        </div>
    );
};

export default UsersTable;