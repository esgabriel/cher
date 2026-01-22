import React, { useState, useEffect } from 'react';
import companyService from '../../../services/companyService';
import CreateCompanyModal from './Modals/CreateCompanyModal';
import ManageBranchesModal from './Modals/ManageBranchesModal';

const CompaniesTab = () => {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    // Modals
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [isBranchesModalOpen, setIsBranchesModalOpen] = useState(false);

    useEffect(() => {
        loadCompanies();
    }, []);

    const loadCompanies = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await companyService.getCompanies({ search });

            if (response.success) {
                setCompanies(response.data.companies);
            }
        } catch (err) {
            setError('Error al cargar compañías');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        loadCompanies();
    };

    const handleCreateSuccess = (newCompany) => {
        setCompanies(prev => [newCompany, ...prev]);
    };

    const handleDeleteCompany = async (companyId) => {
        if (!confirm('¿Estás seguro de eliminar esta compañía? Esta acción no se puede deshacer.')) {
            return;
        }

        try {
            setLoading(true);
            const response = await companyService.deleteCompany(companyId);

            if (response.success) {
                setCompanies(prev => prev.filter(c => c.id !== companyId));
            }
        } catch (err) {
            alert(err.message || 'Error al eliminar compañía');
        } finally {
            setLoading(false);
        }
    };

    const handleManageBranches = (company) => {
        setSelectedCompany(company);
        setIsBranchesModalOpen(true);
    };

    return (
        <div className="companies-tab">
            {/* Filtros */}
            <div className="filters-bar" style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <input
                        type="text"
                        placeholder="Buscar compañía..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        style={{ flex: 1, maxWidth: '400px' }}
                    />
                    <button
                        className="btn btn--secondary btn--fit"
                        onClick={handleSearch}
                        disabled={loading}
                    >
                        Buscar
                    </button>
                    <button
                        className="btn btn--primary btn--fit"
                        onClick={() => setIsCreateModalOpen(true)}
                        disabled={loading}
                    >
                        + Nueva Compañía
                    </button>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="alert alert--error" style={{ marginBottom: '24px' }}>
                    {error}
                </div>
            )}

            {/* Tabla de compañías */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                    Cargando compañías...
                </div>
            ) : companies.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                    {search ? 'No se encontraron compañías' : 'No hay compañías registradas. Crea la primera para comenzar.'}
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table">
                        <thead>
                        <tr>
                            <th>Compañía</th>
                            <th>Email Manager</th>
                            <th>Sucursales</th>
                            <th>Usuarios</th>
                            <th>Ubicación</th>
                            <th>Acciones</th>
                        </tr>
                        </thead>
                        <tbody>
                        {companies.map(company => (
                            <tr key={company.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        {company.logo && (
                                            <img
                                                src={`http://localhost:8000/storage/${company.logo}`}
                                                alt={company.company_name}
                                                style={{ width: '40px', height: '40px', objectFit: 'contain', borderRadius: '4px' }}
                                            />
                                        )}
                                        <strong>{company.company_name}</strong>
                                    </div>
                                </td>
                                <td>{company.email_company_manager}</td>
                                <td>
                                        <span className="badge">
                                            {company.branches_count || 0}
                                        </span>
                                </td>
                                <td>
                                        <span className="badge">
                                            {company.users_count || 0}
                                        </span>
                                </td>
                                <td>
                                    <small style={{ color: 'var(--text-muted)' }}>
                                        {company.location || '-'}
                                    </small>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <button
                                            className="btn btn--small btn--secondary"
                                            onClick={() => handleManageBranches(company)}
                                            title="Gestionar sucursales"
                                        >
                                            Sucursales
                                        </button>
                                        <button
                                            className="btn btn--small btn--danger"
                                            onClick={() => handleDeleteCompany(company.id)}
                                            disabled={loading || company.users_count > 0}
                                            title={company.users_count > 0 ? 'No se puede eliminar con usuarios asignados' : 'Eliminar'}
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modals */}
            <CreateCompanyModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSuccess={handleCreateSuccess}
            />

            <ManageBranchesModal
                isOpen={isBranchesModalOpen}
                onClose={() => {
                    setIsBranchesModalOpen(false);
                    setSelectedCompany(null);
                    loadCompanies(); // Recargar para actualizar contadores
                }}
                company={selectedCompany}
            />
        </div>
    );
};

export default CompaniesTab;