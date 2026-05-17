import { useState, useEffect, useRef } from 'react';
import axios from '../api/axios';
import StockOutForm from '../components/StockOutForm';
import { formatRWF } from '../utils/currency';

const StockOut = () => {
  const [stockOutRecords, setStockOutRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const tableRef = useRef();

  const fetchStockOut = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/stockout');
      setStockOutRecords(response.data);
    } catch (err) {
      console.error('Failed to fetch stock out records:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStockOut(); }, []);

  const filtered = stockOutRecords.filter((r) => {
    const d = new Date(r.stockOutDate);
    if (dateFrom && d < new Date(dateFrom)) return false;
    if (dateTo && d > new Date(dateTo + 'T23:59:59')) return false;
    return true;
  });

  const totalFiltered = filtered.reduce((sum, r) => sum + r.stockOutTotalPrice, 0);

  const handlePrint = () => {
    const content = tableRef.current.innerHTML;
    const win = window.open('', '_blank');
    win.document.write(`
      <html><head><title>Ibyasohowe - SIMS</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h2 { margin-bottom: 16px; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th { background: #f1f5f9; padding: 10px; text-align: left; border-bottom: 2px solid #e2e8f0; }
        td { padding: 10px; border-bottom: 1px solid #f1f5f9; }
        .badge-danger { background:#fee2e2; color:#b91c1c; padding:2px 8px; border-radius:20px; }
        .total-row td { font-weight: bold; background: #f8fafc; }
        @media print { button { display: none; } }
      </style></head>
      <body><h2>Amateka y'Ibyasohowe - SIMS</h2>${content}</body></html>
    `);
    win.document.close();
    win.print();
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Ibyasohowe</h1>
          <p>Sohora ibice mu bubiko</p>
        </div>
      </div>

      <StockOutForm onStockRemoved={fetchStockOut} />

      <div className="table-card">
        <div className="table-card-header">
          <h2>Amateka y'Ibyasohowe <span className="count-badge">{filtered.length}</span></h2>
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
            <p>Nta makuru y'ibyasohowe arahari.</p>
          </div>
        ) : (
          <div className="table-wrapper" ref={tableRef}>
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Izina ry'Igice</th>
                  <th>Icyiciro</th>
                  <th>Umubare Wasohowe</th>
                  <th>Igiciro cy'Kimwe</th>
                  <th>Igiciro Cyose</th>
                  <th>Itariki</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((record, index) => (
                  <tr key={record._id}>
                    <td className="td-num">{index + 1}</td>
                    <td className="td-name">{record.partId?.name || <span className="deleted-part">Igice cyasibwe</span>}</td>
                    <td><span className="category-tag">{record.partId?.category || '—'}</span></td>
                    <td><span className="badge badge-danger">-{record.stockOutQuantity}</span></td>
                    <td className="td-price">{formatRWF(record.stockOutUnitPrice)}</td>
                    <td className="td-total">{formatRWF(record.stockOutTotalPrice)}</td>
                    <td>{new Date(record.stockOutDate).toLocaleDateString('rw-RW')}</td>
                  </tr>
                ))}
                <tr className="total-row">
                  <td colSpan={5} style={{ textAlign: 'right', fontWeight: 600 }}>Igiciro Cyose:</td>
                  <td className="td-total">{formatRWF(totalFiltered)}</td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default StockOut;
