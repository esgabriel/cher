import { Link, useLocation } from 'react-router-dom';
import { useMemo } from 'react';
import { useAuth } from '../../hooks/useAuth.jsx';
import { ICONS } from '../../hooks/icons';
import { NAV } from '../../hooks/navigation';

const Sidebar = () => {
    const location = useLocation();
    const { getUserRole } = useAuth();

    // Obtener items del menú según el rol del usuario
    const navItems = useMemo(() => {
        const role = getUserRole();
        return NAV[role] || NAV.user;
    }, [getUserRole]);

    return (
        <aside className="dash__sidebar" aria-label="Dashboard navigation">
            <div className="sidenav">
                {navItems.map((item, index) => {

                    if (item.section) {
                        return (
                            <div key={`section-${index}`} className="sidenav__section">
                                <div className="sidenav__title">{item.section}</div>
                            </div>
                        );
                    }

                    const isActive = location.pathname === item.href;

                    return (
                        <Link
                            key={item.key}
                            to={item.href}
                            className="sidenav__link"
                            aria-current={isActive ? "page" : undefined}
                        >
                            {ICONS[item.icon]}
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </aside>
    );
};

export default Sidebar;