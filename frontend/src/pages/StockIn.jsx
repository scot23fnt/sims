import { useState, useEffect, useRef } from 'react';
import axios from '../api/axios';
import StockInForm from '../components/StockInForm';

const StockIn = () => {
  const [stockInRecords, setStockInRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const tableRef = useRef();

  const fetchStockIn = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/stockin');
      setStockInRecords(response.data);
    } catch (err) {
      console.error('Failed to fetch stock in records:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStockIn(); }, []);

  const filtered = stockInRecords.filter((r) => {
    const d = new Date(r.stockInDate);
    if (dateFrom && d < new Date(dateFrom)) return false;
    if (dateTo && d > new Date(dateTo + 'T23:59:59')) return false;
    return true;
  });

  const handlePrint = () => {
    const content = tableRef.current.innerHTML;
    const win = window.open('', '_blank');
    win.document.write(`
      <html><head><title>Ibyinjiye - SIMS</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h2 { margin-bottom: 16px; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th { background: #f1f5f9; padding: 10px; text-align: left; border-bottom: 2px solid #e2e8f0; }
        td { padding: 10px; border-bottom: 1px solid #f1f5f9; }
        .badge-success { background:#dcfce7; color:#15803d; padding:2px 8px; border-radius:20px; }
        @media print { button { display: none; } }
      </style></head>
      <body><h2>Amateka y'Ibyinjiye - SIMS</h2>${content}</body></html>
    `);
    win.document.close();
    win.print();
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Ibyinjiye</h1>
          <p>Ongeraho ibice mu bubiko</p>
        </div>
      </div>

      <StockInForm onStockAdded={fetchStockIn} />

      <div className="table-card">
        <div className="table-card-header">
          <h2>Amateka y'Ibyinjiye <span className="count-badge">{filtered.length}</span></h2>
          <div className="table-toolbar">
            <div className="date-filter">
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                title="Kuva ku itariki"
              />
              <span className="date-sep">→</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                title="Kugeza ku itariki"
              />
              {(dateFrom || dateTo) && (
                <button className="btn btn-ghost btn-sm" onClick={() => { setDateFrom(''); setDateTo(''); }}>
                  ✕
                </button>
              )}
            </div>
            <button className="btn btn-print btn-sm" onClick={handlePrint}>
              🖨 Sohora
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading">Gutegereza...</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>Nta makuru y'ibyinjiye arahari.</p>
          </div>
        ) : (
          <div className="table-wrapper" ref={tableRef}>
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Izina ry'Igice</th>
                  <th>Icyiciro</th>
                  <th>Umubare Winjiye</th>
                  <th>Itariki</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((record, index) => (
                  <tr key={record._id}>
                    <td className="td-num">{index + 1}</td>
                    <td className="td-name">{record.partId?.name || <span className="deleted-part">Igice cyasibwe</span>}</td>
                    <td><span className="category-tag">{record.partId?.category || '—'}</span></td>
                    <td><span className="badge badge-success">+{record.stockInQuantity}</span></td>
                    <td>{new Date(record.stockInDate).toLocaleDateString('rw-RW')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default StockIn;
