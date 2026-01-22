import React, { useState } from 'react';
import companyService from "../../../../services/companyService";

const CreateCompanyModal = ({ isOpen, onClose, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [logoPreview, setLogoPreview] = useState(null);

    const [formData, setFormData] = useState({
        company_name: '',
        email_company_manager: '',
        location: '',
        logo: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validar tamaño (max 2MB)
            if (file.size > 2048 * 1024) {
                setError('El logo no debe superar 2MB');
                return;
            }

            // Validar tipo
            if (!['image/jpeg', 'image/png', 'image/jpg', 'image/svg+xml'].includes(file.type)) {
                setError('El logo debe ser JPG, PNG o SVG');
                return;
            }

            setFormData(prev => ({ ...prev, logo: file }));

            // Preview
            const reader = new FileReader();
            reader.onloadend = () => setLogoPreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await companyService.createCompany(formData);

            if (response.success) {
                onSuccess(response.data.company);
                handleClose();
            }
        } catch (err) {
            setError(err.message || 'Error al crear compañía');
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setFormData({
            company_name: '',
            email_company_manager: '',
            location: '',
            logo: null,
        });
        setLogoPreview(null);
        setError('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Crear Nueva Compañía</h2>
                    <button className="modal-close" onClick={handleClose}>&times;</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        {error && (
                            <div className="alert alert--error">
                                {error}
                            </div>
                        )}

                        {/* Nombre de la compañía */}
                        <div className="form-group">
                            <label htmlFor="company_name">
                                Nombre de la Compañía <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                id="company_name"
                                name="company_name"
                                value={formData.company_name}
                                onChange={handleChange}
                                required
                                placeholder="Ej: ACME Corp"
                                disabled={loading}
                            />
                        </div>

                        {/* Email del manager */}
                        <div className="form-group">
                            <label htmlFor="email_company_manager">
                                Email del Manager <span className="required">*</span>
                            </label>
                            <input
                                type="email"
                                id="email_company_manager"
                                name="email_company_manager"
                                value={formData.email_company_manager}
                                onChange={handleChange}
                                required
                                placeholder="manager@company.com"
                                disabled={loading}
                            />
                        </div>

                        {/* Ubicación */}
                        <div className="form-group">
                            <label htmlFor="location">Ubicación</label>
                            <textarea
                                id="location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                rows={3}
                                placeholder="Dirección completa de la compañía"
                                disabled={loading}
                            />
                        </div>

                        {/* Logo */}
                        <div className="form-group">
                            <label htmlFor="logo">Logo de la Compañía</label>
                            <input
                                type="file"
                                id="logo"
                                accept="image/jpeg,image/png,image/jpg,image/svg+xml"
                                onChange={handleLogoChange}
                                disabled={loading}
                            />
                            <small className="form-text">Máximo 2MB. Formatos: JPG, PNG, SVG</small>

                            {logoPreview && (
                                <div className="logo-preview" style={{ marginTop: '12px' }}>
                                    <img src={logoPreview} alt="Preview" style={{ maxWidth: '200px', maxHeight: '100px' }} />
                                </div>
                            )}
                        </div>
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
                            disabled={loading}
                        >
                            {loading ? 'Creando...' : 'Crear Compañía'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateCompanyModal;