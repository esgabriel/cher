import React, { useState, useEffect } from 'react';


const AssignBranchesModal = ({ isOpen, onClose, user, onSave }) => {
    const [loading, setLoading] = useState(false);
    const [companies, setCompanies] = useState([]);
    const [selectedBranches, setSelectedBranches] = useState([]);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (isOpen) {
            loadCompaniesAndBranches();
            if (user) {
                // Pre-seleccionar las sucursales actuales del usuario
                const currentBranchIds = user.branches?.map(b => b.id) || [];
                setSelectedBranches(currentBranchIds);
            }
        }
    }, [isOpen, user]);

    const loadCompaniesAndBranches = async () => {
        try {
            setLoading(true);
            setError('');

            // Por ahora asumo que existe un servicio de compañías
            const response = await fetch('/api/companies', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json'
                }
            });
            const data = await response.json();

            if (data.success) {
                setCompanies(data.data.companies);
            }
        } catch (err) {
            setError(err.message || 'Error al cargar compañías y sucursales');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleBranch = (branchId) => {
        setSelectedBranches(prev => {
            if (prev.includes(branchId)) {
                return prev.filter(id => id !== branchId);
            } else {
                return [...prev, branchId];
            }
        });
    };

    const handleToggleCompany = (company) => {
        const companyBranchIds = company.branches?.map(b => b.id) || [];
        const allSelected = companyBranchIds.every(id => selectedBranches.includes(id));

        if (allSelected) {
            // Deseleccionar todas las sucursales de esta compañía
            setSelectedBranches(prev => prev.filter(id => !companyBranchIds.includes(id)));
        } else {
            // Seleccionar todas las sucursales de esta compañía
            setSelectedBranches(prev => {
                const newSelection = [...prev];
                companyBranchIds.forEach(id => {
                    if (!newSelection.includes(id)) {
                        newSelection.push(id);
                    }
                });
                return newSelection;
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (selectedBranches.length === 0) {
            setError('Debes seleccionar al menos una sucursal');
            return;
        }

        try {
            setLoading(true);
            setError('');
            await onSave(selectedBranches);
        } catch (err) {
            setError(err.message || 'Error al asignar sucursales');
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setSelectedBranches([]);
        setSearchTerm('');
        setError('');
        onClose();
    };

    const filteredCompanies = companies.filter(company => {
        if (!searchTerm) return true;

        const searchLower = searchTerm.toLowerCase();
        const companyMatch = company.company_name?.toLowerCase().includes(searchLower);
        const branchMatch = company.branches?.some(branch =>
            branch.branch_name?.toLowerCase().includes(searchLower)
        );

        return companyMatch || branchMatch;
    });

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal-content modal-content--medium" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">Asignar Sucursales</h2>
                    <button
                        type="button"
                        className="modal-close"
                        onClick={handleClose}
                        disabled={loading}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        {error && (
                            <div className="alert alert--error" style={{ marginBottom: '20px' }}>
                                {error}
                            </div>
                        )}

                        {user && (
                            <div className="callout callout--info" style={{ marginBottom: '20px' }}>
                                <p>
                                    <strong>Usuario:</strong> {user.name} ({user.email})
                                </p>
                                <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>
                                    Selecciona las sucursales a las que tendrá acceso este usuario.
                                </p>
                            </div>
                        )}

                        {/* Buscador */}
                        <div className="form-group" style={{ marginBottom: '20px' }}>
                            <input
                                type="text"
                                className="input"
                                placeholder="Buscar compañía o sucursal..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Contador de selección */}
                        <div style={{ marginBottom: '16px', fontSize: '14px', color: 'var(--text-muted)' }}>
                            <strong>{selectedBranches.length}</strong> sucursal(es) seleccionada(s)
                        </div>

                        {/* Lista de compañías y sucursales */}
                        {loading ? (
                            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                Cargando compañías y sucursales...
                            </div>
                        ) : filteredCompanies.length === 0 ? (
                            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                No se encontraron compañías o sucursales
                            </div>
                        ) : (
                            <div className="branches-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                {filteredCompanies.map(company => {
                                    const companyBranchIds = company.branches?.map(b => b.id) || [];
                                    const allSelected = companyBranchIds.length > 0 &&
                                        companyBranchIds.every(id => selectedBranches.includes(id));
                                    const someSelected = companyBranchIds.some(id => selectedBranches.includes(id)) && !allSelected;

                                    return (
                                        <div key={company.id} className="company-group" style={{ marginBottom: '24px' }}>
                                            {/* Compañía header */}
                                            <div
                                                className="company-header"
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    padding: '12px',
                                                    backgroundColor: 'var(--background-secondary)',
                                                    borderRadius: '8px',
                                                    marginBottom: '8px',
                                                    cursor: 'pointer',
                                                }}
                                                onClick={() => handleToggleCompany(company)}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={allSelected}
                                                    ref={input => {
                                                        if (input) {
                                                            input.indeterminate = someSelected;
                                                        }
                                                    }}
                                                    onChange={() => handleToggleCompany(company)}
                                                    onClick={(e) => e.stopPropagation()}
                                                    style={{ marginRight: '12px' }}
                                                />
                                                <div style={{ flex: 1 }}>
                                                    <strong>{company.company_name}</strong>
                                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                                                        {company.branches?.length || 0} sucursal(es)
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Sucursales */}
                                            {company.branches && company.branches.length > 0 && (
                                                <div className="branches-group" style={{ paddingLeft: '32px' }}>
                                                    {company.branches.map(branch => (
                                                        <label
                                                            key={branch.id}
                                                            className="branch-item"
                                                            style={{
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                padding: '10px 12px',
                                                                borderRadius: '6px',
                                                                cursor: 'pointer',
                                                                transition: 'background-color 0.2s',
                                                            }}
                                                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--background-hover)'}
                                                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedBranches.includes(branch.id)}
                                                                onChange={() => handleToggleBranch(branch.id)}
                                                                style={{ marginRight: '12px' }}
                                                            />
                                                            <span>{branch.branch_name}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn--secondary"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="btn btn--primary"
                            disabled={loading || selectedBranches.length === 0}
                        >
                            {loading ? 'Guardando...' : 'Asignar Sucursales'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AssignBranchesModal;