import React from 'react';

const EmailInput = ({
                        value,
                        onChange,
                        placeholder = "Email Address",
                        required = false,
                        disabled = false
                    }) => {
    return (
        <div className="field">
            <label className="label" htmlFor="email">
                Correo electrónico
            </label>

            <div className="ds-field__control">
                <span className="ds-field__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                        <path
                            d="M4 6h16v12H4z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                        />
                        <path
                            d="m4 7 8 6 8-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </span>
                <input
                    className="input ds-input--icon"
                    id="email"
                    name="email"
                    type="email"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    required={required}
                    disabled={disabled}
                />
            </div>
        </div>
    );
};

export default EmailInput;