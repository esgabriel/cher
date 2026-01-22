import React, { useState, useEffect } from 'react';
import Modal from '../../../Common/Modal';

const InviteUserModal = ({ isOpen, onClose, onInvite }) => {
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');

    useEffect(() => {
        if (isOpen) {
            generateCode();
            setEmail('');
        }
    }, [isOpen]);

    const generateCode = () => {
        const newCode = 'INV-' + Math.random().toString(36).substring(2, 6).toUpperCase();
        setCode(newCode);
    };

    const handleSubmit = () => {
        onInvite({ email, code });
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Invitar Nuevo Usuario"
            footer={
                <>
                    <button className="btn btn--secondary" onClick={onClose}>Cancelar</button>
                    <button className="btn btn--primary" onClick={handleSubmit}>Enviar Invitación</button>
                </>
            }
        >
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="label">Correo Electrónico</label>
                <input
                    type="email"
                    className="input input--full"
                    placeholder="usuario@empresa.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoFocus
                />
            </div>

            <div className="form-group">
                <label className="label">Código de Invitación</label>
                
                <input
                    type="text"
                    className="input input--read-only"
                    value={code}
                    readOnly
                    onClick={(e) => { 
                        e.target.select(); 
                        navigator.clipboard.writeText(code); 
                    }}
                    title="Clic para seleccionar"
                    style={{ fontFamily: 'monospace', letterSpacing: '1px', fontWeight: 'bold' }}
                />
                
                <button
                    className="btn btn--secondary"
                    onClick={generateCode}
                    style={{ marginTop: '10px', width: '100%' }} 
                >
                    ↻ Regenerar Código
                </button>
                
                <div style={{ 
                    marginTop: '12px', 
                    display: 'flex', 
                    gap: '10px', 
                    alignItems: 'start',
                    padding: '10px 12px',
                    backgroundColor: 'rgba(115, 178, 207, 0.1)',
                    borderRadius: '8px',
                    border: '1px solid rgba(115, 178, 207, 0.2)'
                }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--info)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}>
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="16" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                    <span style={{ fontSize: '12px', color: 'var(--text)', opacity: 0.9, lineHeight: '1.4' }}>
                        Este código se enviará automáticamente en el correo de bienvenida para que el usuario pueda validarse.
                    </span>
                </div>
            </div>
        </Modal>
    );
};

export default InviteUserModal;