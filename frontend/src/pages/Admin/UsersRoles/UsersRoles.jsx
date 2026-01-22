import React, { useEffect, useState } from 'react';

import AppHero from '../../../components/Common/AppHero';
import StatsRow from '../../../components/Common/StatsRow';
import PageActions from '../../../components/Common/PageActions';
import UsersFilters from '../../../components/Admin/UsersRoles/UsersFilters';
import UsersTable from '../../../components/Admin/UsersRoles/UsersTable';
import SelectedUserDetails from '../../../components/Admin/UsersRoles/SelectedUserDetails';
import CompaniesTab from '../../../components/Admin/UsersRoles/CompaniesTab';
import InviteUserModal from '../../../components/Admin/UsersRoles/Modals/InviteUserModal';
import EditUserModal from '../../../components/Admin/UsersRoles/Modals/EditUserModal';

import userService from '../../../services/userService';

const UsersRoles = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [filters, setFilters] = useState({
    search: '',
    role: 'all',
    status: 'all'
  });

  // KPIs dinámicos
  const [kpis, setKpis] = useState([
    { label: 'Total usuarios', value: '0', trend: null },
    { label: 'Activos', value: '0', trend: null },
    { label: 'Pendientes', value: '0', trend: null },
    { label: 'Administradores', value: '0', trend: null },
  ]);

  // Control modal states
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isAssignBranchesOpen, setIsAssignBranchesOpen] = useState(false);

  useEffect(() => {
    document.title = 'Data Share - Users & Roles';
    document.body.setAttribute('data-page', 'admin-users-roles');
    return () => document.body.removeAttribute('data-page');
  }, []);

  // Cargar usuarios al montar y cuando cambien los filtros
  useEffect(() => {
    if (activeTab === 'users') {
      loadUsers();
    }
  }, [activeTab, filters]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await userService.getUsers({
        search: filters.search,
        role: filters.role,
        status: filters.status,
      });

      if (response.success) {
        setUsers(response.data.users);
        updateKPIs(response.data.users);
      }
    } catch (err) {
      setError(err.message || 'Error al cargar usuarios');
      console.error('Error cargando usuarios:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateKPIs = (usersList) => {
    const total = usersList.length;
    const active = usersList.filter(u => u.is_validated === 'approved').length;
    const pending = usersList.filter(u => u.is_validated === 'pending_approval' || u.is_validated === 'pending_start').length;
    const admins = usersList.filter(u => u.role === 'admin').length;

    setKpis([
      { label: 'Total usuarios', value: total.toString(), trend: null },
      { label: 'Activos', value: active.toString(), trend: null },
      { label: 'Pendientes', value: pending.toString(), trend: null },
      { label: 'Administradores', value: admins.toString(), trend: null },
    ]);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      role: 'all',
      status: 'all'
    });
  };

  const handleSelectUser = (user) => {
    setSelectedUser(user);
  };

  const handleExport = () => {
    console.log('Exportando usuarios...');
    // TODO: Implementar exportación a CSV
  };

  const handleOpenInvite = () => {
    setIsInviteOpen(true);
  };

  const submitInvite = async (data) => {
    try {
      setLoading(true);
      const response = await userService.createUser(data);

      if (response.success) {
        setIsInviteOpen(false);
        loadUsers(); // Recargar lista
        alert('Usuario creado exitosamente');
      }
    } catch (err) {
      alert(err.message || 'Error al crear usuario');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenEdit = () => {
    if (!selectedUser) return;
    setIsEditOpen(true);
  };

  const submitEdit = async (updatedData) => {
    try {
      setLoading(true);
      const response = await userService.updateUser(selectedUser.id, updatedData);

      if (response.success) {
        setIsEditOpen(false);
        setSelectedUser(response.data.user);
        loadUsers(); // Recargar lista
        alert('Usuario actualizado exitosamente');
      }
    } catch (err) {
      alert(err.message || 'Error al actualizar usuario');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAssignBranches = () => {
    if (!selectedUser) return;
    setIsAssignBranchesOpen(true);
  };

  const submitAssignBranches = async (branchIds) => {
    try {
      setLoading(true);
      const response = await userService.assignBranches(selectedUser.id, branchIds);

      if (response.success) {
        setIsAssignBranchesOpen(false);
        setSelectedUser(response.data.user);
        loadUsers(); // Recargar lista
        alert('Sucursales asignadas exitosamente');
      }
    } catch (err) {
      alert(err.message || 'Error al asignar sucursales');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!confirm('¿Estás seguro de eliminar este usuario?')) return;

    try {
      setLoading(true);
      const response = await userService.deleteUser(userId);

      if (response.success) {
        setSelectedUser(null);
        loadUsers(); // Recargar lista
        alert('Usuario eliminado exitosamente');
      }
    } catch (err) {
      alert(err.message || 'Error al eliminar usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="page page--admin-users-roles">
        <div className="container container--wide">
          {/* Hero */}
          <AppHero
              title="Usuarios y Roles"
              subtitle="Gestiona cuentas, asigna roles, aplica el menor privilegio y revoca accesos al instante."
          />

          {/* Toolbar */}
          <div className="callout batches-strip" style={{ marginTop: '24px' }}>
            <PageActions>
              <button
                  className="btn btn--fit"
                  type="button"
                  onClick={handleOpenInvite}
                  disabled={loading}
              >
                Invitar usuario
              </button>
              <button
                  className="btn btn--secondary btn--fit"
                  type="button"
                  onClick={loadUsers}
                  disabled={loading}
              >
                {loading ? 'Cargando...' : 'Actualizar'}
              </button>
              <button
                  className="btn btn--secondary btn--fit"
                  type="button"
                  onClick={() => console.log('Crear rol')}
              >
                Crear rol
              </button>
              <button
                  className="btn btn--secondary btn--fit"
                  type="button"
                  onClick={handleExport}
                  disabled={loading}
              >
                Exportar usuarios (CSV)
              </button>
            </PageActions>
          </div>

          {/* KPIs */}
          <section className="ur-kpis" aria-label="KPIs de usuarios">
            <StatsRow items={kpis} wrapperClass="ur-kpi-grid" />
          </section>

          {/* Workspace */}
          <section className="card ur-workspace" aria-label="Espacio de trabajo">
            <div className="card__header ur-workspace__header">
              <div className="ur-tabs" role="tablist" aria-label="Pestañas">
                <button className={`chip ur-tab ${activeTab === 'users' ? 'is-active' : ''}`} onClick={() => setActiveTab('users')}>
                  Usuarios
                </button>
                <button className={`chip ur-tab ${activeTab === 'companies' ? 'is-active' : ''}`} onClick={() => setActiveTab('companies')}>
                  Compañías y Sucursales
                </button>
                <button className={`chip ur-tab ${activeTab === 'roles' ? 'is-active' : ''}`} onClick={() => setActiveTab('roles')}>
                  Roles
                </button>
                <button className={`chip ur-tab ${activeTab === 'permissions' ? 'is-active' : ''}`} onClick={() => setActiveTab('permissions')}>
                  Permisos
                </button>
                <button className={`chip ur-tab ${activeTab === 'sessions' ? 'is-active' : ''}`} onClick={() => setActiveTab('sessions')}>
                  Sesiones y Tokens
                </button>
              </div>

              <div className="ur-audit-hint">
                <span className="pill pill--muted">Audit trail ON — cambios registrados.</span>
              </div>
            </div>

            <div className="card__body ur-workspace__body">
              {/* Error Alert */}
              {error && (
                  <div className="alert alert--error" style={{ marginBottom: '20px' }}>
                    {error}
                  </div>
              )}

              {/* Tab: Usuarios */}
              {activeTab === 'users' && (
                  <section aria-label="Pestaña usuarios">
                    <UsersFilters
                        filters={filters}
                        onFilterChange={handleFilterChange}
                        onClear={handleClearFilters}
                    />
                    <div className="ur-layout" aria-label="Layout tabla y detalle">
                      <UsersTable
                          users={users}
                          onSelectUser={handleSelectUser}
                          loading={loading}
                      />

                      <SelectedUserDetails
                          user={selectedUser}
                          onEditClick={handleOpenEdit}
                          onAssignBranchesClick={handleOpenAssignBranches}
                          onDeleteClick={handleDeleteUser}
                      />
                    </div>
                  </section>
              )}

              {/* Tab: Compañías y Sucursales */}
              {activeTab === 'companies' && (
                  <CompaniesTab />
              )}

              {/* Otros tabs */}
              {['roles', 'permissions', 'sessions'].includes(activeTab) && (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    Contenido de {activeTab} próximamente...
                  </div>
              )}
            </div>
          </section>

          {/* Modal Invite User */}
          <InviteUserModal
              isOpen={isInviteOpen}
              onClose={() => setIsInviteOpen(false)}
              onInvite={submitInvite}
          />

          {/* Modal Edit User */}
          <EditUserModal
              isOpen={isEditOpen}
              onClose={() => setIsEditOpen(false)}
              user={selectedUser}
              onSave={submitEdit}
          />
        </div>
      </div>
  );
};

export default UsersRoles;