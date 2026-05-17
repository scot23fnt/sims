import { useState } from 'react';
import axios from '../api/axios';
import { formatRWF } from '../utils/currency';
import { useLang } from '../context/LangContext';

const PartTable = ({ parts, onRefresh }) => {
  const { t } = useLang();
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [updating, setUpdating] = useState(false);
  const [search, setSearch] = useState('');

  const handleDelete = async (id) => {
    if (!window.confirm('Urashaka gusiba iki gice?')) return;
    setDeletingId(id);
    try {
      await axios.delete(`/spareparts/${id}`);
      if (onRefresh) onRefresh();
    } catch (err) {
      alert(err.response?.data?.message || 'Byanze gusiba igice');
    } finally {
      setDeletingId(null);
    }
  };

  const handleEditOpen = (part) => {
    setEditingId(part._id);
    setEditData({ name: part.name, category: part.category, quantity: part.quantity, unitPrice: part.unitPrice });
  };

  const handleEditCancel = () => { setEditingId(null); setEditData({}); };

  const handleEditChange = (e) => setEditData({ ...editData, [e.target.name]: e.target.value });

  const handleUpdate = async (id) => {
    setUpdating(true);
    try {
      await axios.put(`/spareparts/${id}`, {
        name: editData.name,
        category: editData.category,
        quantity: Number(editData.quantity),
        unitPrice: Number(editData.unitPrice),
      });
      setEditingId(null);
      setEditData({});
      if (onRefresh) onRefresh();
    } catch (err) {
      alert(err.response?.data?.message || 'Byanze guhindura igice');
    } finally {
      setUpdating(false);
    }
  };

  const filtered = parts.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const editPreview =
    editData.quantity && editData.unitPrice
      ? formatRWF(Number(editData.quantity) * Number(editData.unitPrice))
      : null;

  return (
    <div className="table-card">
      <div className="table-card-header">
        <h2>{t.spareParts} <span className="count-badge">{parts.length}</span></h2>
        <div className="search-box">
          <span className="search-icon">&#9906;</span>
          <input
            type="text"
            placeholder={t.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>{search ? t.noPartsFound : t.noParts}</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>{t.name}</th>
                <th>{t.category}</th>
                <th>{t.quantity}</th>
                <th>{t.unitPrice}</th>
                <th>{t.totalPrice}</th>
                <th>{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((part, index) => (
                <>
                  <tr
                    key={part._id}
                    className={`${deletingId === part._id ? 'row-deleting' : ''} ${editingId === part._id ? 'row-editing-active' : ''}`}
                  >
                    <td className="td-num">{index + 1}</td>
                    <td className="td-name">{part.name}</td>
                    <td><span className="category-tag">{part.category}</span></td>
                    <td>
                      <span className={`badge ${part.quantity <= 5 ? 'badge-danger' : part.quantity <= 20 ? 'badge-warning' : 'badge-success'}`}>
                        {part.quantity}
                      </span>
                    </td>
                    <td className="td-price">{formatRWF(part.unitPrice)}</td>
                    <td className="td-total">{formatRWF(part.totalPrice)}</td>
                    <td>
                      <div className="action-btns">
                        {editingId === part._id ? (
                          <button className="btn btn-ghost btn-sm" onClick={handleEditCancel}>{t.cancel}</button>
                        ) : (
                          <button className="btn btn-edit btn-sm" onClick={() => handleEditOpen(part)} disabled={!!deletingId}>{t.edit}</button>
                        )}
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(part._id)}
                          disabled={deletingId === part._id || editingId === part._id}
                        >
                          {deletingId === part._id ? '...' : t.delete}
                        </button>
                      </div>
                    </td>
                  </tr>

                  {editingId === part._id && (
                    <tr key={`edit-${part._id}`} className="edit-row">
                      <td colSpan={7}>
                        <div className="edit-panel">
                          <div className="edit-panel-header">
                            <span className="edit-panel-title">{t.edit}: <strong>{part.name}</strong></span>
                            {editPreview && <span className="price-preview">{t.newTotal}: {editPreview}</span>}
                          </div>
                          <div className="edit-fields">
                            <div className="form-group">
                              <label>{t.partName}</label>
                              <input type="text" name="name" value={editData.name} onChange={handleEditChange} required />
                            </div>
                            <div className="form-group">
                              <label>{t.category}</label>
                              <input type="text" name="category" value={editData.category} onChange={handleEditChange} required />
                            </div>
                            <div className="form-group">
                              <label>{t.quantity}</label>
                              <input type="number" name="quantity" value={editData.quantity} onChange={handleEditChange} min="0" required />
                            </div>
                            <div className="form-group">
                              <label>{t.unitPrice} (Frw)</label>
                              <input type="number" name="unitPrice" value={editData.unitPrice} onChange={handleEditChange} min="0" required />
                            </div>
                          </div>
                          <div className="edit-actions">
                            <button className="btn btn-ghost btn-sm" onClick={handleEditCancel} disabled={updating}>{t.cancel}</button>
                            <button className="btn btn-primary btn-sm" onClick={() => handleUpdate(part._id)} disabled={updating}>
                              {updating ? <span className="btn-loading"><span className="spinner" /> {t.adding}</span> : t.confirm}
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PartTable;
