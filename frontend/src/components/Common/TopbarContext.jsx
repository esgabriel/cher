import { useLocation } from 'react-router-dom';
import { PAGE_CONTEXTS } from '../../hooks/pageContexts';

const TopbarContext = ({ lang = 'en' }) => {
  const location = useLocation();
  
  // Mapear rutas a identificadores de página
  const getPageKey = (pathname) => {
    if (pathname === '/login') return 'login';
    if (pathname === '/register') return 'register';
    if (pathname === '/mfa') return 'mfa';
    if (pathname === '/verify') return 'verify-email';
    if (pathname === '/dashboard') return 'dashboard';
    if (pathname === '/data-viewer') return 'data-viewer';
    if (pathname === '/exports') return 'exports';
    if (pathname === '/validation') return 'validation-progress';
    return 'dashboard'; // default
  };

  const pageKey = getPageKey(location.pathname);
  const pageConfig = PAGE_CONTEXTS[pageKey] || PAGE_CONTEXTS.dashboard;
  
  const renderItem = (item, index) => {
    if (item.type === 'crumb') {
      const text = typeof item.text === 'string' 
        ? item.text 
        : (item.text[lang] || item.text.en);
      
      return (
        <span key={`crumb-${index}`} className="pill pill--muted">
          {text}
        </span>
      );
    }
    
    if (item.type === 'pillMuted') {
      return (
        <span key={`pill-${index}`} className="pill pill--muted">
          {item.text}
        </span>
      );
    }
    
    if (item.type === 'pill') {
      return (
        <span key={`pill-${index}`} className="pill">
          {item.text}
        </span>
      );
    }
    
    return null;
  };

  return (
    <div className="topbar__meta">
      {pageConfig.context.map(renderItem)}
    </div>
  );
};

export default TopbarContext;