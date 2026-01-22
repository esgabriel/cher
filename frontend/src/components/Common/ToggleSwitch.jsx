import React from 'react';

const ToggleSwitch = ({ label, helpText, checked, onChange, disabled = false }) => {
    return (
        <div className="pol-row">
            <div className="pol-row__text">
                <div className="pol-row__label">{label}</div>
                {helpText && <div className="form-help">{helpText}</div>}
            </div>
            <label className="switch" aria-label={label}>
                <input
                    className="switch__input"
                    type="checkbox"
                    checked={checked}
                    onChange={onChange}
                    disabled={disabled}
                />
                <span className="switch__track" aria-hidden="true"></span>
            </label>
        </div>
    );
};

export default ToggleSwitch;