import { useState } from 'react';
import axios from '../api/axios';
import { formatRWF } from '../utils/currency';
import { useLang } from '../context/LangContext';

const PartForm = ({ onPartAdded }) => {
  const { t } = useLang();
  const [formData, setFormData] = useState({ name: '', category: '', quantity: '', unitPrice: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await axios.post('/spareparts', {
        name: formData.name,
        category: formData.category,
        quantity: Number(formData.quantity),
        unitPrice: Number(formData.unitPrice),
      });
      setSuccess(t.partAdded);
      setFormData({ name: '', category: '', quantity: '', unitPrice: '' });
      setTimeout(() => { setSuccess(''); if (onPartAdded) onPartAdded(); }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || t.failedAdd);
    } finally {
      setLoading(false);
    }
  };

  const preview = formData.quantity && formData.unitPrice
    ? formatRWF(Number(formData.quantity) * Number(formData.unitPrice))
    : null;

  return (
    <div className="form-card">
      <div className="form-card-header">
        <h2>{t.addNewPart}</h2>
        {preview && <span className="price-preview">{t.totalPreview}: {preview}</span>}
      </div>

      {error   && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="part-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">{t.partName}</label>
            <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder={t.egBrakePad} required />
          </div>
          <div className="form-group">
            <label htmlFor="category">{t.category}</label>
            <input id="category" type="text" name="category" value={formData.category} onChange={handleChange} placeholder={t.egVehicle} required />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="quantity">{t.quantity}</label>
            <input id="quantity" type="number" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="0" min="0" required />
          </div>
          <div className="form-group">
            <label htmlFor="unitPrice">{t.unitPrice} (Frw)</label>
            <input id="unitPrice" type="number" name="unitPrice" value={formData.unitPrice} onChange={handleChange} placeholder="0" min="0" required />
          </div>
        </div>
        <button type="submit" className="btn btn-primary btn-submit" disabled={loading}>
          {loading ? <span className="btn-loading"><span className="spinner" /> {t.adding}</span> : t.addPartBtn}
        </button>
      </form>
    </div>
  );
};

export default PartForm;
