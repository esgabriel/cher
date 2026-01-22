import React from 'react';
import { Link } from 'react-router-dom';

const FormLinks = () => {
    return (
        <div className="form-links" aria-label="Account links">
            <Link className="link" to="/forgot-password" aria-label="Recover password">
                ¿Olvidaste tu contraseña?
            </Link>
            <span className="form-links__sep" aria-hidden="true">
        •
      </span>
            <Link className="link" to="/register" aria-label="Create an account">
                Registrarse
            </Link>
        </div>
    );
};

export default FormLinks;