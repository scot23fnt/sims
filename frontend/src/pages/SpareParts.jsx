import { useState, useEffect } from 'react';
import axios from '../api/axios';
import PartForm from '../components/PartForm';
import PartTable from '../components/PartTable';

const SpareParts = () => {
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchParts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/spareparts');
      setParts(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch spare parts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchParts();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Ibice by'Imodoka</h1>
        <p>Gucunga ibice byose biri mu bubiko</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <PartForm onPartAdded={fetchParts} />

      {loading ? (
        <div className="loading">Loading spare parts...</div>
      ) : (
        <PartTable parts={parts} onRefresh={fetchParts} />
      )}
    </div>
  );
};

export default SpareParts;
