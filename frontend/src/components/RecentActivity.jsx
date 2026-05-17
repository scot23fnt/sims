import { useEffect, useState } from 'react';
import axios from '../api/axios';
import { formatRWF } from '../utils/currency';
import { useLang } from '../context/LangContext';

const RecentActivity = () => {
  const { t } = useLang();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [inRes, outRes] = await Promise.all([
          axios.get('/stockin'),
          axios.get('/stockout'),
        ]);

        const inItems = inRes.data.map((r) => ({
          id: r._id,
          type: 'in',
          part: r.partId?.name || 'Igice cyasibwe',
          qty: r.stockInQuantity,
          date: new Date(r.stockInDate),
        }));

        const outItems = outRes.data.map((r) => ({
          id: r._id,
          type: 'out',
          part: r.partId?.name || 'Igice cyasibwe',
          qty: r.stockOutQuantity,
          total: r.stockOutTotalPrice,
          date: new Date(r.stockOutDate),
        }));

        const merged = [...inItems, ...outItems]
          .sort((a, b) => b.date - a.date)
          .slice(0, 8);

        setActivities(merged);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
    const interval = setInterval(fetch, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="table-card">
      <div className="table-card-header">
        <h2>{t.recentActivity}</h2>
        <span className="count-badge">{activities.length}</span>
      </div>

      {loading ? (
        <div className="loading">{t.waiting}</div>
      ) : activities.length === 0 ? (
        <div className="empty-state">
          <p>{t.noActivity}</p>
        </div>
      ) : (
        <ul className="activity-list">
          {activities.map((a) => (
            <li key={a.id} className="activity-item">
              <div className={`activity-dot ${a.type === 'in' ? 'dot-in' : 'dot-out'}`} />
              <div className="activity-body">
                <span className="activity-part">{a.part}</span>
                <span className={`badge ${a.type === 'in' ? 'badge-success' : 'badge-danger'}`}>
                  {a.type === 'in' ? `+${a.qty} ${t.stockIn}` : `-${a.qty} ${t.stockOut}`}
                </span>
                {a.type === 'out' && a.total && (
                  <span className="activity-price">{formatRWF(a.total)}</span>
                )}
              </div>
              <span className="activity-date">
                {a.date.toLocaleDateString()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentActivity;
