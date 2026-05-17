import { useState, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useLang } from '../context/LangContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const { lang, switchLang, t } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { path: '/',           label: t.dashboard,  icon: '⊞' },
    { path: '/spareparts', label: t.spareParts,  icon: '◎' },
    { path: '/stockin',    label: t.stockIn,     icon: '↓' },
    { path: '/stockout',   label: t.stockOut,    icon: '↑' },
    { path: '/profile',    label: t.profile,     icon: '○' },
  ];

  return (
    <>
      <button
        className="mobile-menu-btn"
        onClick={() => setMobileOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}

      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">S</div>
          <div>
            <h2>SIMS</h2>
            <span>{t.system}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-section-label">MENU</p>
          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="nav-icon">{link.icon}</span>
                  <span>{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer">

          <div className="user-info">
            <div className="user-avatar-circle">
              {user?.photo
                ? <img src={user.photo} alt="avatar" className="avatar-img" />
                : user?.name?.charAt(0).toUpperCase()
              }
            </div>
            <div className="user-details">
              <p className="user-name">{user?.name}</p>
              <p className="user-role">{user?.role}</p>
            </div>
          </div>

          <button className="btn-logout" onClick={logout}>
            {t.logout}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
