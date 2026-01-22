import React from 'react';

/**
 * Lista de reglas de validación de contraseña
 * Muestra checks verdes cuando se cumplen
 */
const PasswordRules = ({ rules }) => {
    const rulesList = [
        { key: 'minLength', label: 'Minimum 12 characters' },
        { key: 'uppercase', label: 'Include at least one uppercase letter' },
        { key: 'number', label: 'Include at least one number' },
        { key: 'special', label: 'Include at least one special character' }
    ];

    return (
        <ul className="rule-list" aria-label="Password requirements">
            {rulesList.map(rule => (
                <li
                    key={rule.key}
                    className={`rule ${rules[rule.key] ? 'rule--valid' : ''}`}
                >
                    <span
                        className="rule__icon"
                        aria-hidden="true"
                        style={{
                            color: rules[rule.key]
                                ? 'var(--success)'
                                : 'var(--muted)',
                            transition: 'color 200ms ease'
                        }}
                    >
                        <svg viewBox="0 0 24 24" fill="none">
                            <path
                                d="M20 6 9 17l-5-5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </span>
                    <span style={{
                        color: rules[rule.key]
                            ? 'var(--text)'
                            : 'var(--muted)',
                        transition: 'color 200ms ease'
                    }}>
                        {rule.label}
                    </span>
                </li>
            ))}
        </ul>
    );
};

export default PasswordRules;