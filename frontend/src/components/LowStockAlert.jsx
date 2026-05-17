import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import { useLang } from '../context/LangContext';

const LowStockAlert = () => {
  const { t } = useLang();
  const [lowParts, setLowParts] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get('/spareparts');
        setLowParts(res.data.filter((p) => p.quantity <= 5));
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
    const interval = setInterval(fetch, 15000);
    return () => clearInterval(interval);
  }, []);

  if (lowParts.length === 0) return null;

  return (
    <div className="low-stock-alert">
      <div className="low-stock-icon">!</div>
      <div className="low-stock-content">
        <strong>{t.lowStockAlert}</strong>{' '}
        {lowParts.map((p, i) => (
          <span key={p._id}>
            <strong>{p.name}</strong> ({p.quantity} {t.remaining})
            {i < lowParts.length - 1 ? ', ' : ''}
          </span>
        ))}
      </div>
      <Link to="/stockin" className="low-stock-btn">
        {t.addStockLink}
      </Link>
    </div>
  );
};

export default LowStockAlert;
