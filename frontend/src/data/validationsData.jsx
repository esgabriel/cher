import React from 'react';

export const VALIDATION_KPIS = [
    { 
        label: 'Nuevos', value: '12', color: 'kpi--blue', 
        icon: '+' 
    },
    { 
        label: 'En revisión', value: '5', color: 'kpi--purple', 
        icon: '⏳' 
    },
    { 
        label: 'Falta info', value: '3', color: 'kpi--orange', 
        icon: '?' 
    },
    { 
        label: 'Aprobados (7d)', value: '44', color: 'kpi--green', 
        icon: '✓' 
    },
    { 
        label: 'Rechazados (7d)', value: '8', color: '',
        icon: '✕' 
    },
    { 
        label: 'Riesgo SLA', value: '2', color: '', 
        icon: '!' 
    }
];

export const MOCK_QUEUE = [
    { 
        id: 'VAL-10492', user: 'Usuario 01', email: 'u01@****.com', time: 'Enviado hace 2h', 
        active: true,
        flags: [
            { label: 'BORROSO', class: 'pill--warn' },
            { label: 'REVISIÓN MANUAL', class: 'pill--info' }
        ],
        badges: [
            { label: 'EN REVISIÓN', class: 'pill--info' },
            { label: 'MEDIO', class: 'pill--neutral' }
        ],
        assignee: 'Admin 01',
        iconType: 'ID'
    },
    { 
        id: 'VAL-10488', user: 'Usuario 12', email: 'u12@****.com', time: 'Enviado hace 4h', 
        active: false,
        flags: [
            { label: 'NO COINCIDE', class: 'pill--error' }
        ],
        badges: [
            { label: 'NUEVO', class: 'pill--neutral' },
            { label: 'BAJO', class: 'pill--neutral' }
        ],
        assignee: 'Sin asignar',
        iconType: 'ID'
    },
    { 
        id: 'VAL-10377', user: 'Usuario 03', email: 'u03@****.com', time: 'Enviado hace 1d', 
        active: false,
        flags: [
            { label: 'DOC. VENCIDO', class: 'pill--warn' },
            { label: 'DUPLICADO', class: 'pill--info' }
        ],
        badges: [
            { label: 'FALTA INFO', class: 'pill--warn' },
            { label: 'ALTO', class: 'pill--neutral' }
        ],
        assignee: 'Admin 02',
        iconType: 'POA.' // Comprobante de domicilio
    },
];