import React from 'react';

const Stepper = ({ steps }) => {
    
    const getStatusClass = (status) => {
        if(status === "done") return "step step--done";
        if(status === "active") return "step step--active";
        if(status === "error") return "step step--error";
        return "step";
    };

    const getHint = (step) => {
        if (step.hint) return step.hint;
        if(step.status === "done") return "Completado";
        if(step.status === "active") return "En progreso";
        if(step.status === "error") return "Requiere atención";
        return "Pendiente";
    };

    return (
        <ol className="stepper" aria-label="Checklist steps">
            {steps?.map((step, index) => (
                <li key={index} className={getStatusClass(step.status)}>
                    <div className="step__rail" aria-hidden="true">
                        <div className="step__dot"></div>
                        <div className="step__line"></div>
                    </div>
                    <div>
                        <div className="step__label">{step.label}</div>
                        <div className="step__hint">{getHint(step)}</div>
                    </div>
                </li>
            ))}
        </ol>
    );
};

export default Stepper;