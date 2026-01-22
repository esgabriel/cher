import React from 'react';

export const USERS_KPIS = [
    { 
        label: 'Total usuarios', value: '4', color: 'kpi--blue', 
        icon: <span className="appmark">U</span> 
    },
    { 
        label: 'Sesiones activas', value: '1', color: 'kpi--purple', 
        icon: <span className="appmark">S</span> 
    },
    { 
        label: 'Admins', value: '1', color: 'kpi--green', 
        icon: <span className="appmark">A</span> 
    },
    { 
        label: 'Pendientes', value: '1', color: 'kpi--orange', 
        icon: <span className="appmark">I</span> 
    }
];

export const MOCK_USERS = [
    { 
        id: 1, 
        name: 'Admin 01', 
        email: 'admin01@company.com', 
        role: 'admin', 
        is_validated: 'approved',
        deleted_at: null,
        mfa_enabled: true, 
        last_activity: 1735689600, 
        created_at: '2025-10-02T10:00:00' 
    },
    { 
        id: 2, 
        name: 'User 07', 
        email: 'u07@company.com', 
        role: 'user', 
        is_validated: 'pending_start',
        deleted_at: null,
        mfa_enabled: true,
        last_activity: 1735603200, 
        created_at: '2025-12-01T14:30:00' 
    },
    { 
        id: 3, 
        name: 'User 12', 
        email: 'u12@company.com', 
        role: 'user', 
        is_validated: 'rejected',
        deleted_at: null,
        mfa_enabled: false,
        last_activity: null,
        created_at: '2025-12-20T09:00:00' 
    },
    { 
        id: 4, 
        name: 'User 18', 
        email: 'u18@company.com', 
        role: 'user', 
        is_validated: 'approved', 
        deleted_at: '2025-12-18T11:03:00',
        mfa_enabled: true,
        last_activity: 1734519780,
        created_at: '2025-11-15T16:20:00' 
    },
];