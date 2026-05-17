import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Dashboard' },
    { path: '/spareparts', label: 'Spare Parts' },
    { path: '/stockin', label: 'Stock In' },
    { path: '/stockout', label: 'Stock Out' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>SIMS</h1>
        <span>Stock Inventory Management System</span>
      </div>
      <ul className="navbar-links">
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={location.pathname === link.path ? 'active' : ''}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
