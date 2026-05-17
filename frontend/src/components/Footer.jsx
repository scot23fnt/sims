import { useLang } from '../context/LangContext';

const Footer = () => {
  const { lang } = useLang();

  return (
    <footer className="footer">
      <p>
        &copy; {new Date().getFullYear()} SIMS &mdash;{' '}
        {lang === 'rw' ? "Sisitemu y'Ububiko bw'Ibice" : 'Stock Inventory Management System'}
      </p>
    </footer>
  );
};

export default Footer;
