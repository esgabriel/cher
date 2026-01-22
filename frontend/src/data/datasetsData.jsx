import React from 'react';
const Icons = {
    server: (
        <svg className="icon" viewBox="0 0 24 24" fill="none">
            <path d="M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" stroke="currentColor" strokeWidth="2"/>
        </svg>
    ),
    check: (
        <svg className="icon" viewBox="0 0 24 24" fill="none">
            <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    ),
    lock: (
        <svg className="icon" viewBox="0 0 24 24" fill="none">
            <path d="M7 11V8a5 5 0 0 1 10 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M6 11h12v10H6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
    ),
    flag: (
        <svg className="icon" viewBox="0 0 24 24" fill="none">
            <path d="M12 9v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <path d="M10.3 4.3h3.4L21 20H3z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
    )
};
export const DATASETS_KPIS = [
    { label: 'Total de datasets', value: '27', color: 'blue', icon: Icons.server },
    { label: 'Activos', value: '21', color: 'green', icon: Icons.check },
    { label: 'Bloqueados', value: '3', color: 'purple', icon: Icons.lock },
    { label: 'PII detectado', value: '6', color: 'orange', icon: Icons.flag },
];
export const DATASETS_LIST = [
    {
        id: 'ds-1',
        name: 'Propiedades_2026_Q1',
        source: 'Importaciones / Propiedades_2026_Q1.xlsx',
        records: '84,220',
        pii: 'Bajo',
        piiClass: 'pill--info',
        owner: 'a.lee@corp.com',
        updated: 'hace 2h',
        status: 'Activo',
        statusClass: 'pill--ok',
        retention: '365d',
        masking: 'ACTIVO'
    },
    {
        id: 'ds-2',
        name: 'Finanzas_Q1_2026',
        source: 'Importaciones / Finanzas_Q1_2026.xlsx',
        records: '12,884',
        pii: 'Alto',
        piiClass: 'pill--error',
        owner: 'j.smith@corp.com',
        updated: 'hace 1d',
        status: 'Revisión',
        statusClass: 'pill--warn',
        retention: '365d',
        masking: 'ACTIVO'
    },
    {
        id: 'ds-3',
        name: 'Perfiles_Cliente_Norte',
        source: 'Lotes / Perfiles_Cliente_Norte',
        records: '5,103',
        pii: 'PII',
        piiClass: 'pill--error',
        owner: 'm.hernandez@corp.com',
        updated: 'hace 3d',
        status: 'Bloqueado',
        statusClass: 'pill--neutral',
        retention: '365d',
        masking: 'ACTIVO'
    },
    {
        id: 'ds-4',
        name: 'Registros_Auditoría_Disp',
        source: 'Sistema / Logs de dispositivos',
        records: '1,240,911',
        pii: 'Ninguno',
        piiClass: 'pill--neutral',
        owner: 'secops@corp.com',
        updated: 'hace 6d',
        status: 'Activo',
        statusClass: 'pill--ok',
        retention: '30d',
        masking: 'INACTIVO'
    },
    {
        id: 'ds-5',
        name: 'Importaciones_Staging',
        source: 'Importaciones / Staging',
        records: '19,004',
        pii: 'Bajo',
        piiClass: 'pill--info',
        owner: 'ops@corp.com',
        updated: 'hace 8d',
        status: 'Activo',
        statusClass: 'pill--ok',
        retention: '30d',
        masking: 'INACTIVO'
    },
    {
        id: 'ds-6',
        name: 'Tickets_Soporte',
        source: 'Sistema / Tickets',
        records: '2,814',
        pii: 'Bajo',
        piiClass: 'pill--info',
        owner: 'support@corp.com',
        updated: 'hace 12d',
        status: 'Activo',
        statusClass: 'pill--ok',
        retention: '90d',
        masking: 'ACTIVO'
    }
];