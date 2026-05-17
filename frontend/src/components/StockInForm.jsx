import { useState, useEffect } from 'react';
import axios from '../api/axios';

const StockInForm = ({ onStockAdded }) => {
  const [parts, setParts] = useState([]);
  const [formData, setFormData] = useState({ partId: '', stockInQuantity: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchParts = async () => {
      try {
        const response = await axios.get('/spareparts');
        setParts(response.data);
      } catch (err) {
        console.error('Failed to fetch parts:', err);
      }
    };
    fetchParts();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await axios.post('/stockin', {
        partId: formData.partId,
        stockInQuantity: Number(formData.stockInQuantity),
      });
      setSuccess('Ibice byinjiye neza!');
      setFormData({ partId: '', stockInQuantity: '' });
      setTimeout(() => {
        setSuccess('');
        if (onStockAdded) onStockAdded();
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || 'Byanze kongeraho ibice');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <div className="form-card-header">
        <h2>Ongeraho Ibice Byinjiye</h2>
      </div>

      {error && <div className="alert alert-error">⚠ {error}</div>}
      {success && <div className="alert alert-success">✓ {success}</div>}

      <form onSubmit={handleSubmit} className="part-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="partId">Hitamo Igice</label>
            <select
              id="partId"
              name="partId"
              value={formData.partId}
              onChange={handleChange}
              required
            >
              <option value="">-- Hitamo igice --</option>
              {parts.map((part) => (
                <option key={part._id} value={part._id}>
                  {part.name} (Ubu: {part.quantity})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="stockInQuantity">Umubare Wonjereraho</label>
            <input
              id="stockInQuantity"
              type="number"
              name="stockInQuantity"
              value={formData.stockInQuantity}
              onChange={handleChange}
              placeholder="0"
              min="1"
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-submit" disabled={loading}>
          {loading ? (
            <span className="btn-loading"><span className="spinner" /> Kongeraho...</span>
          ) : (
            '+ Injiza Ibice'
          )}
        </button>
      </form>
    </div>
  );
};

export default StockInForm;
