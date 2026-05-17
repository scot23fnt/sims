import { useState, useEffect, useRef } from 'react';
import axios from '../api/axios';
import { formatRWF } from '../utils/currency';
import { useLang } from '../context/LangContext';

const Reports = () => {
  const { t } = useLang();
  const [parts, setParts] = useState([]);
  const [stockIn, setStockIn] = useState([]);
  const [stockOut, setStockOut] = useState([]);
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  });
  const printRef = useRef();

  useEffect(() => {
    const fetch = async () => {
      const [p, si, so] = await Promise.all([
        axios.get('/spareparts'),
        axios.get('/stockin'),
        axios.get('/stockout'),
      ]);
      setParts(p.data);
      setStockIn(si.data);
      setStockOut(so.data);
    };
    fetch();
  }, []);

  const [year, mon] = month.split('-').map(Number);

  const filteredIn = stockIn.filter((r) => {
    const d = new Date(r.stockInDate);
    return d.getFullYear() === year && d.getMonth() + 1 === mon;
  });

  const filteredOut = stockOut.filter((r) => {
    const d = new Date(r.stockOutDate);
    return d.getFullYear() === year && d.getMonth() + 1 === mon;
  });

  const totalIn  = filteredIn.reduce((s, r) => s + r.stockInQuantity, 0);
  const totalOut = filteredOut.reduce((s, r) => s + r.stockOutQuantity, 0);
  const totalRevenue = filteredOut.reduce((s, r) => s + r.stockOutTotalPrice, 0);
  const totalValue = parts.reduce((s, p) => s + p.totalPrice, 0);

  const handlePrint = () => {
    const content = printRef.current.innerHTML;
    const win = window.open('', '_blank');
    win.document.write(`<html><head><title>Report - SIMS</title>
    <style>
      body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}
      h1{font-size:20px;margin-bottom:4px}p{color:#64748b;margin-bottom:20px}
      .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:24px}
      .card{border:1px solid #e2e8f0;border-radius:8px;padding:16px}
      .card h3{font-size:22px;font-weight:700;margin:4px 0}
      .card p{font-size:12px;color:#64748b;margin:0}
      table{width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px}
      th{background:#f1f5f9;padding:10px;text-align:left;border-bottom:2px solid #e2e8f0}
      td{padding:10px;border-bottom:1px solid #f1f5f9}
      h2{font-size:15px;margin:20px 0 10px}
    </style></head><body>${content}</body></html>`);
    win.document.close();
    win.print();
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>Monthly inventory summary</p>
        </div>
        <div className="header-actions">
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="month-picker"
          />
          <button className="btn btn-primary" onClick={handlePrint}>
            Print Report
          </button>
        </div>
      </div>

      <div ref={printRef}>
        <h1 style={{ marginBottom: 4 }}>SIMS — Monthly Report</h1>
        <p style={{ color: '#64748b', marginBottom: 20 }}>{month}</p>

        <div className="stats-grid" style={{ marginBottom: 24 }}>
          {[
            { label: 'Stock In (qty)',    value: totalIn,                  color: 'stat-green' },
            { label: 'Stock Out (qty)',   value: totalOut,                 color: 'stat-orange' },
            { label: 'Revenue',          value: formatRWF(totalRevenue),  color: 'stat-purple' },
            { label: 'Inventory Value',  value: formatRWF(totalValue),    color: 'stat-blue' },
          ].map((s) => (
            <div className="stat-card" key={s.label}>
              <div className={`stat-icon ${s.color}`}>◈</div>
              <div className="stat-info">
                <h3>{s.value}</h3>
                <p className="stat-label">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="report-grid">
          <div className="table-card">
            <h2 className="section-title">Stock In — {month}</h2>
            {filteredIn.length === 0 ? (
              <p className="empty-message">No records.</p>
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead><tr><th>#</th><th>Part</th><th>Qty</th><th>Date</th></tr></thead>
                  <tbody>
                    {filteredIn.map((r, i) => (
                      <tr key={r._id}>
                        <td>{i + 1}</td>
                        <td>{r.partId?.name || '—'}</td>
                        <td><span className="badge badge-success">+{r.stockInQuantity}</span></td>
                        <td>{new Date(r.stockInDate).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="table-card">
            <h2 className="section-title">Stock Out — {month}</h2>
            {filteredOut.length === 0 ? (
              <p className="empty-message">No records.</p>
            ) : (
              <div className="table-wrapper">
                <table className="table">
                  <thead><tr><th>#</th><th>Part</th><th>Qty</th><th>Total</th><th>Date</th></tr></thead>
                  <tbody>
                    {filteredOut.map((r, i) => (
                      <tr key={r._id}>
                        <td>{i + 1}</td>
                        <td>{r.partId?.name || '—'}</td>
                        <td><span className="badge badge-danger">-{r.stockOutQuantity}</span></td>
                        <td className="td-total">{formatRWF(r.stockOutTotalPrice)}</td>
                        <td>{new Date(r.stockOutDate).toLocaleDateString()}</td>
                      </tr>
                    ))}
                    <tr className="total-row">
                      <td colSpan={3} style={{ textAlign: 'right', fontWeight: 600 }}>Total:</td>
                      <td className="td-total">{formatRWF(totalRevenue)}</td>
                      <td />
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="table-card" style={{ marginTop: 20 }}>
          <h2 className="section-title">Current Inventory</h2>
          <div className="table-wrapper">
            <table className="table">
              <thead><tr><th>#</th><th>Part</th><th>Category</th><th>Qty</th><th>Unit Price</th><th>Total Value</th></tr></thead>
              <tbody>
                {parts.map((p, i) => (
                  <tr key={p._id}>
                    <td>{i + 1}</td>
                    <td className="td-name">{p.name}</td>
                    <td><span className="category-tag">{p.category}</span></td>
                    <td><span className={`badge ${p.quantity <= 5 ? 'badge-danger' : 'badge-success'}`}>{p.quantity}</span></td>
                    <td>{formatRWF(p.unitPrice)}</td>
                    <td className="td-total">{formatRWF(p.totalPrice)}</td>
                  </tr>
                ))}
                <tr className="total-row">
                  <td colSpan={5} style={{ textAlign: 'right', fontWeight: 600 }}>Grand Total:</td>
                  <td className="td-total">{formatRWF(totalValue)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
