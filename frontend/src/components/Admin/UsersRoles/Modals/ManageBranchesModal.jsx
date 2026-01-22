import React, { useState, useEffect } from 'react';
import companyService from "../../../../services/companyService";
import userService from "../../../../services/userService";

const ManageBranchesModal = ({ isOpen, onClose, company }) => {
    const [loading, setLoading] = useState(false);
    const [branches, setBranches] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newBranchName, setNewBranchName] = useState('');
    const [error, setError] = useState('');

    // Estados para gestión de usuarios por sucursal
    const [expandedBranch, setExpandedBranch] = useState(null);
    const [branchUsers, setBranchUsers] = useState({});
    const [loadingBranchUsers, setLoadingBranchUsers] = useState({});
    const [showAddUserForm, setShowAddUserForm] = useState({});
    const [selectedUsersToAdd, setSelectedUsersToAdd] = useState({});

    useEffect(() => {
        if (isOpen && company) {
            loadBranches();
            loadAllUsers();
        }
        return () => {
            // Reset al cerrar
            setExpandedBranch(null);
            setBranchUsers({});
            setShowAddUserForm({});
            setSelectedUsersToAdd({});
        };
    }, [isOpen, company]);

    const loadBranches = async () => {
        try {
            setLoading(true);
            const response = await companyService.getBranches({ company_id: company.id });

            if (response.success) {
                setBranches(response.data.branches);
            }
        } catch (err) {
            setError('Error al cargar sucursales');
        } finally {
            setLoading(false);
        }
    };

    const loadAllUsers = async () => {
        try {
            const response = await userService.getUsers();
            if (response.success) {
                setAllUsers(response.data.users);
            }
        } catch (err) {
            console.error('Error al cargar usuarios:', err);
        }
    };

    const loadBranchUsers = async (branchId) => {
        try {
            setLoadingBranchUsers(prev => ({ ...prev, [branchId]: true }));
            const response = await companyService.getBranchUsers(branchId);

            if (response.success) {
                setBranchUsers(prev => ({
                    ...prev,
                    [branchId]: response.data.users
                }));
            }
        } catch (err) {
            console.error('Error al cargar usuarios de sucursal:', err);
        } finally {
            setLoadingBranchUsers(prev => ({ ...prev, [branchId]: false }));
        }
    };

    const handleToggleBranch = async (branchId) => {
        if (expandedBranch === branchId) {
            setExpandedBranch(null);
        } else {
            setExpandedBranch(branchId);
            if (!branchUsers[branchId]) {
                await loadBranchUsers(branchId);
            }
        }
    };

    const handleCreateBranch = async (e) => {
        e.preventDefault();

        if (!newBranchName.trim()) {
            setError('El nombre de la sucursal es requerido');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const response = await companyService.createBranch({
                branch_name: newBranchName,
                company_id: company.id,
            });

            if (response.success) {
                setBranches(prev => [...prev, response.data.branch]);
                setNewBranchName('');
                setShowCreateForm(false);
            }
        } catch (err) {
            setError(err.message || 'Error al crear sucursal');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteBranch = async (branchId) => {
        if (!confirm('¿Estás seguro de eliminar esta sucursal?')) return;

        try {
            setLoading(true);
            const response = await companyService.deleteBranch(branchId);

            if (response.success) {
                setBranches(prev => prev.filter(b => b.id !== branchId));
                // Limpiar datos relacionados
                setBranchUsers(prev => {
                    const newState = { ...prev };
                    delete newState[branchId];
                    return newState;
                });
            }
        } catch (err) {
            setError(err.message || 'Error al eliminar sucursal');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleAddUserForm = (branchId) => {
        setShowAddUserForm(prev => ({
            ...prev,
            [branchId]: !prev[branchId]
        }));
        setSelectedUsersToAdd(prev => ({
            ...prev,
            [branchId]: prev[branchId] || []
        }));
    };

    const handleSelectUserToAdd = (branchId, userId) => {
        setSelectedUsersToAdd(prev => {
            const currentUsers = prev[branchId] || [];
            const isSelected = currentUsers.includes(userId);

            return {
                ...prev,
                [branchId]: isSelected
                    ? currentUsers.filter(id => id !== userId)
                    : [...currentUsers, userId]
            };
        });
    };

    const handleAssignUsers = async (branchId) => {
        const userIds = selectedUsersToAdd[branchId] || [];

        if (userIds.length === 0) {
            setError('Selecciona al menos un usuario');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const response = await companyService.assignMultipleUsers(branchId, userIds);

            if (response.success) {
                // Recargar usuarios de la sucursal
                await loadBranchUsers(branchId);

                // Limpiar selección
                setSelectedUsersToAdd(prev => ({
                    ...prev,
                    [branchId]: []
                }));
                setShowAddUserForm(prev => ({
                    ...prev,
                    [branchId]: false
                }));

                alert(`${response.data.assigned} usuario(s) asignado(s) exitosamente`);
            }
        } catch (err) {
            setError(err.message || 'Error al asignar usuarios');
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveUserFromBranch = async (branchId, userId) => {
        if (!confirm('¿Estás seguro de remover este usuario de la sucursal?')) return;

        try {
            setLoading(true);
            const response = await companyService.removeUserFromBranch(branchId, userId);

            if (response.success) {
                // Actualizar lista local
                setBranchUsers(prev => ({
                    ...prev,
                    [branchId]: prev[branchId].filter(u => u.id !== userId)
                }));
            }
        } catch (err) {
            setError(err.message || 'Error al remover usuario');
        } finally {
            setLoading(false);
        }
    };

    const getAvailableUsersForBranch = (branchId) => {
        const assignedUserIds = (branchUsers[branchId] || []).map(u => u.id);
        return allUsers.filter(user => !assignedUserIds.includes(user.id));
    };

    const handleClose = () => {
        setShowCreateForm(false);
        setNewBranchName('');
        setError('');
        setExpandedBranch(null);
        setShowAddUserForm({});
        setSelectedUsersToAdd({});
        onClose();
    };

    if (!isOpen || !company) return null;

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal-content modal-content--large" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Gestionar Sucursales - {company.company_name}</h2>
                    <button className="modal-close" onClick={handleClose}>&times;</button>
                </div>

                <div className="modal-body">
                    {error && (
                        <div className="alert alert--error" style={{ marginBottom: '16px' }}>
                            {error}
                        </div>
                    )}

                    {/* Botón para crear nueva sucursal */}
                    {!showCreateForm && (
                        <div style={{ marginBottom: '24px' }}>
                            <button
                                className="btn btn--primary"
                                onClick={() => setShowCreateForm(true)}
                                disabled={loading}
                            >
                                + Nueva Sucursal
                            </button>
                        </div>
                    )}

                    {/* Formulario para crear sucursal */}
                    {showCreateForm && (
                        <form onSubmit={handleCreateBranch} style={{ marginBottom: '24px' }}>
                            <div className="card" style={{ padding: '16px' }}>
                                <div className="form-group" style={{ marginBottom: '12px' }}>
                                    <label htmlFor="branch_name">Nombre de la Sucursal</label>
                                    <input
                                        type="text"
                                        id="branch_name"
                                        className="input"
                                        value={newBranchName}
                                        onChange={(e) => setNewBranchName(e.target.value)}
                                        placeholder="Ej: Sucursal Norte"
                                        disabled={loading}
                                        autoFocus
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button
                                        type="submit"
                                        className="btn btn--primary btn--fit"
                                        disabled={loading}
                                    >
                                        Crear
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn--secondary btn--fit"
                                        onClick={() => {
                                            setShowCreateForm(false);
                                            setNewBranchName('');
                                            setError('');
                                        }}
                                        disabled={loading}
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            </div>
                        </form>
                    )}

                    {/* Lista de sucursales */}
                    {loading && branches.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                            Cargando sucursales...
                        </div>
                    ) : branches.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                            No hay sucursales creadas. Crea la primera para comenzar.
                        </div>
                    ) : (
                        <div className="branches-list">
                            {branches.map(branch => (
                                <div key={branch.id} className="card" style={{ marginBottom: '16px' }}>
                                    {/* Header de la sucursal */}
                                    <div
                                        style={{
                                            padding: '16px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            cursor: 'pointer',
                                            borderBottom: expandedBranch === branch.id ? '1px solid var(--border-color)' : 'none'
                                        }}
                                        onClick={() => handleToggleBranch(branch.id)}
                                    >
                                        <div style={{ flex: 1 }}>
                                            <h3 style={{ margin: 0, fontSize: '16px' }}>
                                                {branch.branch_name}
                                            </h3>
                                            <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: 'var(--text-muted)' }}>
                                                {branch.users_count || 0} usuario(s) asignado(s)
                                            </p>
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                            <button
                                                className="btn btn--small btn--danger"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteBranch(branch.id);
                                                }}
                                                disabled={loading || (branch.users_count && branch.users_count > 0)}
                                                title={(branch.users_count && branch.users_count > 0) ? 'No se puede eliminar con usuarios asignados' : 'Eliminar sucursal'}
                                            >
                                                Eliminar
                                            </button>
                                            <span style={{ fontSize: '20px', transform: expandedBranch === branch.id ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                                                ▼
                                            </span>
                                        </div>
                                    </div>

                                    {/* Contenido expandible - Usuarios de la sucursal */}
                                    {expandedBranch === branch.id && (
                                        <div style={{ padding: '16px', backgroundColor: 'var(--background-secondary)' }}>
                                            {/* Botón para agregar usuarios */}
                                            {!showAddUserForm[branch.id] && (
                                                <button
                                                    className="btn btn--secondary btn--small"
                                                    onClick={() => handleToggleAddUserForm(branch.id)}
                                                    style={{ marginBottom: '16px' }}
                                                >
                                                    + Agregar Usuarios
                                                </button>
                                            )}

                                            {/* Formulario para agregar usuarios */}
                                            {showAddUserForm[branch.id] && (
                                                <div className="card" style={{ padding: '16px', marginBottom: '16px' }}>
                                                    <h4 style={{ margin: '0 0 12px 0', fontSize: '14px' }}>
                                                        Seleccionar Usuarios
                                                    </h4>
                                                    <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '12px' }}>
                                                        {getAvailableUsersForBranch(branch.id).length === 0 ? (
                                                            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                                                                No hay usuarios disponibles para asignar
                                                            </p>
                                                        ) : (
                                                            getAvailableUsersForBranch(branch.id).map(user => (
                                                                <label
                                                                    key={user.id}
                                                                    style={{
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        padding: '8px',
                                                                        cursor: 'pointer',
                                                                        borderRadius: '4px',
                                                                        marginBottom: '4px'
                                                                    }}
                                                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--background-hover)'}
                                                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                                                >
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={(selectedUsersToAdd[branch.id] || []).includes(user.id)}
                                                                        onChange={() => handleSelectUserToAdd(branch.id, user.id)}
                                                                        style={{ marginRight: '8px' }}
                                                                    />
                                                                    <div>
                                                                        <div style={{ fontWeight: 500 }}>{user.name}</div>
                                                                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.email}</div>
                                                                    </div>
                                                                </label>
                                                            ))
                                                        )}
                                                    </div>
                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                        <button
                                                            type="button"
                                                            className="btn btn--primary btn--small"
                                                            onClick={() => handleAssignUsers(branch.id)}
                                                            disabled={loading || (selectedUsersToAdd[branch.id] || []).length === 0}
                                                        >
                                                            Asignar ({(selectedUsersToAdd[branch.id] || []).length})
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn--secondary btn--small"
                                                            onClick={() => handleToggleAddUserForm(branch.id)}
                                                        >
                                                            Cancelar
                                                        </button>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Lista de usuarios asignados */}
                                            <div>
                                                <h4 style={{ margin: '0 0 12px 0', fontSize: '14px' }}>
                                                    Usuarios Asignados
                                                </h4>
                                                {loadingBranchUsers[branch.id] ? (
                                                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                                                        Cargando usuarios...
                                                    </p>
                                                ) : !branchUsers[branch.id] || branchUsers[branch.id].length === 0 ? (
                                                    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                                                        No hay usuarios asignados a esta sucursal
                                                    </p>
                                                ) : (
                                                    <div className="table-responsive">
                                                        <table className="table table--compact">
                                                            <thead>
                                                            <tr>
                                                                <th>Usuario</th>
                                                                <th>Email</th>
                                                                <th>Rol</th>
                                                                <th>Acciones</th>
                                                            </tr>
                                                            </thead>
                                                            <tbody>
                                                            {branchUsers[branch.id].map(user => (
                                                                <tr key={user.id}>
                                                                    <td><strong>{user.name}</strong></td>
                                                                    <td>{user.email}</td>
                                                                    <td>
                                                                            <span className={`pill ${user.role === 'admin' ? 'pill--primary' : 'pill--neutral'}`}>
                                                                                {user.role === 'admin' ? 'Admin' : 'Usuario'}
                                                                            </span>
                                                                    </td>
                                                                    <td>
                                                                        <button
                                                                            className="btn btn--small btn--danger"
                                                                            onClick={() => handleRemoveUserFromBranch(branch.id, user.id)}
                                                                            disabled={loading}
                                                                        >
                                                                            Remover
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="modal-footer">
                    <button
                        className="btn btn--secondary"
                        onClick={handleClose}
                        disabled={loading}
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ManageBranchesModal;