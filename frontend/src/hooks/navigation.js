
export const NAV = {
  user: [
    { key: "dashboard", label: "Inicio", href: "/dashboard", icon: "home" },

    { section: "Data" },
    { key: "imported-data-viewer", label: "Buscar", href: "/search", icon: "table" },
    { key: "exports", label: "Compartir", href: "/exports", icon: "upload" },

    { section: "Cuenta" },
    { key: "validation", label: "Validación", href: "/validation", icon: "activity" },
    { key: "my-activity", label: "Mi actividad", href: "/my-activity", icon: "activity" },
  ],

  admin: [
    { key: "dashboard", label: "Inicio", href: "/admin/dashboard", icon: "home" },

    { section: "Data" },
    { key: "excel-import-data-viewer", label: "Importar", href: "/admin/import", icon: "download" },
    { key: "imported-data-viewer", label: "Buscar", href: "/search", icon: "table" },

    { section: "Admin" },
    { key: "admin-users-roles", label: "Users & Roles", href: "/admin/users-roles", icon: "users" },
    { key: "admin-validations", label: "Validations", href: "/admin/validations", icon: "check" },
    { key: "admin-audit-log", label: "Audit Log", href: "/admin/audit-log", icon: "activity" },
    { key: "admin-reports", label: "Reports", href: "/admin/reports", icon: "report" },
    { key: "admin-datasets", label: "Datasets", href: "/admin/datasets", icon: "db" },
    { key: "admin-security-policies", label: "Security Policies", href: "/admin/security-policies", icon: "shield" },
    { key: "admin-system-alerts", label: "System Alerts", href: "/admin/system-alerts", icon: "alert" },



  ]
};
