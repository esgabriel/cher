import { useState, useEffect } from 'react';
import TopbarContext from './TopbarContext';
import { useLanguage } from '../../hooks/useLanguage';
import { useAuth } from '../../hooks/useAuth';

const Header = ({ onToggleNav, showSearch = true }) => {
  const { lang, toggleLang } = useLanguage();
  const { logout, user } = useAuth(); 
  
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('ds_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ds_theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    // Aquí puedes agregar lógica de búsqueda
  };

  return (
      <header className="topbar topbar--fixed" role="banner">
        <div className="container container--wide">
          <div className="topbar__inner topbar__inner--dash">
            {/* Brand/Logo + Hamburger (Desktop) */}
            <div className="topbar__brand-group">
              {/* Hamburger Menu - Desktop  */}
              {onToggleNav && (
                  <button
                      className="pill_hamburger pill--muted pill--btn topbar__hamburger--desktop"
                      type="button"
                      onClick={onToggleNav}
                      aria-label="Toggle navigation"
                  >
                    <svg className="pill__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </button>
              )}

              {/* Logo */}
              <div className="brand">
                <picture className="brand__logo" data-logo="">
                  <source
                      media="(min-width: 768px)"
                      srcSet={theme === 'dark' ? '../assets/logo-horizontal.png' : '../assets/logo-horizontal-light.png'}
                  />
                  <img
                      className="brand__img"
                      src={theme === 'dark' ? '../assets/logo-square.png' : '../assets/logo-square-light.png'}
                      alt="Data Share"
                  />
                </picture>
              </div>
            </div>

            {/* Search Bar */}
            <div className="topbar__search">
              {showSearch && (
                  <>
                    <label className="sr-only" htmlFor="topbarSearch">
                      Search
                    </label>
                    <input
                        id="topbarSearch"
                        className="input input--sm topbar__searchInput"
                        type="search"
                        placeholder="Buscar registros, archivos, exportaciones…"
                        autoComplete="off"
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                  </>
              )}
            </div>

            {/* Actions/Badges */}
            <div className="topbar__badges" aria-label="Header actions">
              {/* Context dinámico (breadcrumbs + pills) */}
              <TopbarContext lang={lang} />

              {/* Hamburger Menu - Mobile - original */}
              {onToggleNav && (
                  <button
                      className="pill_hamburger pill--muted pill--btn topbar__hamburger--mobile"
                      type="button"
                      onClick={onToggleNav}
                      aria-label="Toggle navigation"
                  >
                    <svg className="pill__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </button>
              )}

              {/* Language Toggle Button */}
              <button
                  className="pill pill--muted pill--btn"
                  type="button"
                  onClick={toggleLang}
                  aria-label="Toggle language"
              >
                <span className="pill__text" data-lang-label="">
                  {lang.toUpperCase()}
                </span>
              </button>

              {/* Theme Toggle Button */}
              <button
                  className="pill pill--muted pill--btn"
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
              >
                <svg
                    className="pill__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                >
                  <path
                      d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                  />
                </svg>
              </button>

            {/* Logout Button */}
            {user && (
            <button
                className="pill pill--muted pill--btn"
                type="button"
                onClick={logout}
                aria-label="Cerrar sesión"
                title="Cerrar sesión"
            >
                <svg 
                    className="pill__icon" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    aria-hidden="true"
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
            </button>
            )}

            </div>
          </div>
        </div>
      </header>
  );
};

export default Header;