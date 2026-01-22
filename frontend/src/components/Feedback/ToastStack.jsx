import React from 'react';

const ToastStack = ({ status = 'Ready.', variant = 'muted' }) => {
    return (
        <div className="toast-stack" aria-live="polite" aria-atomic="true">
            <div
                id="pageState"
                className={`toast toast--${variant}`}
                role="status"
            >
        <span className="toast__icon">
          <span className="alert__dot" data-state-dot=""></span>
        </span>
                <div className="toast__text" id="pageStateText">
                    {status}
                </div>
            </div>
        </div>
    );
};

export default ToastStack;