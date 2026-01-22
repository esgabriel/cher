import React, { useState, useEffect } from 'react';
import Modal from '../../../Common/Modal';

const EditUserModal = ({ isOpen, onClose, user, onSave }) => {
    const [formData, setFormData] = useState({ name: '', email: '', role: 'user' });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                role: user.role || 'user'
            });
        }
    }, [user, isOpen]);

    const handleSave = () => {
        onSave(formData);
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Editar Usuario: ${user?.name || ''}`}
            footer={
                <>
                    <button className="btn btn--secondary" onClick={onClose}>Cancelar</button>
                    <button className="btn btn--primary" onClick={handleSave}>Guardar Cambios</button>
                </>
            }
        >
            <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="label">Nombre Completo</label>
                <input
                    type="text"
                    className="input input--full"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="label">Email</label>
                <input
                    type="email"
                    className="input input--full"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
            </div>
            <div className="form-group">
                <label className="label">Rol del Sistema</label>
                <select 
                    className="input input--full"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                >
                    <option value="user">Usuario Estándar</option>
                    <option value="admin">Administrador</option>
                </select>
            </div>
        </Modal>
    );
};

export default EditUserModal;