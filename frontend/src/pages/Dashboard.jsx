import { useState, useEffect, useContext, useCallback } from 'react';
import axios from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import { formatRWFCompact, formatRWF } from '../utils/currency';
import PartForm from '../components/PartForm';
import PartTable from '../components/PartTable';
import LowStockAlert from '../components/LowStockAlert';
import RecentActivity from '../components/RecentActivity';
import LangSwitcher from '../components/LangSwitcher';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { t } = useLang();
  const [parts, setParts] = useState([]);
  const [stockInCount, setStockInCount] = useState(0);
  const [stockOutCount, setStockOutCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchAll = useCallback(async () => {
    try {
      const [partsRes, stockInRes, stockOutRes] = await Promise.all([
        axios.get('/spareparts'),
        axios.get('/stockin'),
        axios.get('/stockout'),
      ]);
      setParts(partsRes.data);
      setStockInCount(stockInRes.data.length);
      setStockOutCount(stockOutRes.data.length);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 10000);
    return () => clearInterval(interval);
  }, [fetchAll]);

  const totalParts = parts.length;
  const lowStock = parts.filter((p) => p.quantity <= 5).length;
  const totalValue = parts.reduce((sum, p) => sum + p.totalPrice, 0);

  const stats = [
    { label: t.totalParts,  value: totalParts,                  color: 'stat-blue',   sub: t.inInventory },
    { label: t.totalIn,     value: stockInCount,                color: 'stat-green',  sub: t.totalRecords },
    { label: t.totalOut,    value: stockOutCount,               color: 'stat-orange', sub: t.totalRecords },
    { label: t.lowStock,    value: lowStock,                    color: 'stat-red',    sub: t.needRestock },
    { label: t.totalValue,  value: formatRWFCompact(totalValue), color: 'stat-purple', sub: t.inventoryWorth, isPrice: true, fullValue: formatRWF(totalValue) },
  ];

  return (
    <div className="page">
      {/* Low stock alert banner */}
      <LowStockAlert />

      <div className="page-header">
        <div>
          <h1>{t.dashboard}</h1>
          <p>{t.welcomeBack}, <strong>{user?.name}</strong></p>
        </div>
        <div className="header-actions">
          <LangSwitcher />
          <button
            className="btn btn-primary btn-icon"
            onClick={() => setShowForm((v) => !v)}
          >
            {showForm ? `✕ ${t.close}` : t.addPart}
          </button>
        </div>
      </div>

      {/* Stat cards */}
      {loading ? (
        <div className="skeleton-grid">
          {[...Array(5)].map((_, i) => <div key={i} className="skeleton-card" />)}
        </div>
      ) : (
        <div className="stats-grid">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <div className={`stat-icon ${s.color}`}>{s.icon}</div>
              <div className="stat-info">
                <h3 className={s.isPrice ? 'stat-value-price' : ''}>{s.value}</h3>
                {s.isPrice && s.fullValue && (
                  <span className="stat-full-price">{s.fullValue}</span>
                )}
                <p className="stat-label">{s.label}</p>
                <span className="stat-sub">{s.sub}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add part form */}
      {showForm && (
        <div className="slide-in">
          <PartForm
            onPartAdded={() => {
              fetchAll();
              setShowForm(false);
            }}
          />
        </div>
      )}

      {/* Two-column: table + recent activity */}
      {loading ? (
        <div className="loading-bar"><div className="loading-bar-inner" /></div>
      ) : (
        <div className="dashboard-grid">
          <div className="dashboard-main">
            <PartTable parts={parts} onRefresh={fetchAll} />
          </div>
          <div className="dashboard-side">
            <RecentActivity />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
