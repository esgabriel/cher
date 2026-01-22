import { Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from '../components/Common/Header';
import Sidebar from '../components/Common/Sidebar';

const DashboardLayout = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const closeNav = () => setIsNavOpen(false);

  useEffect(() => {

    document.body.setAttribute('data-topbar', 'fixed');

    if (isNavOpen) {
      document.body.classList.add('is-nav-open');
    } else {
      document.body.classList.remove('is-nav-open');
    }

    return () => {
      document.body.classList.remove('is-nav-open');
      document.body.removeAttribute('data-topbar');
    };
  }, [isNavOpen]);

  return (
      <>
        <Header onToggleNav={() => setIsNavOpen(!isNavOpen)} isNavOpen={isNavOpen} />
        <div className="dash">
          <Sidebar />
          <main className="page page--dashboard dash__main">
            <Outlet />
          </main>
          <div
              className="dash__overlay"
              aria-hidden="true"
              onClick={closeNav}
          ></div>
        </div>
      </>
  );
};

export default DashboardLayout;