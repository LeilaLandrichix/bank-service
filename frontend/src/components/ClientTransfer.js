import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../services/api';

const ClientTransfer = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    rib: '',
    montant: '',
    ribDestinataire: '',
    motif: ''
  });
  const [bankAccounts, setBankAccounts] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get('/api/client/dashboard');
      if (response.data.bankAccounts && response.data.bankAccounts.length > 0) {
        setBankAccounts(response.data.bankAccounts);
        setFormData(prev => ({
          ...prev,
          rib: response.data.rib
        }));
      }
    } catch (err) {
      setError('Erreur lors du chargement des comptes');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await api.post('/api/client/transfer', {
        ...formData,
        montant: parseFloat(formData.montant)
      });
      setSuccess('Virement effectué avec succès');
      setTimeout(() => {
        navigate('/client/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.response?.data || 'Erreur lors du virement');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Nouveau virement</h2>

        {success && (
          <div className="alert alert-success" role="alert">
            {success}
          </div>
        )}
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="rib" className="form-label">RIB du compte source</label>
            {bankAccounts.length > 1 ? (
              <select
                className="form-select"
                id="rib"
                name="rib"
                value={formData.rib}
                onChange={handleChange}
                required
              >
                {bankAccounts.map((account) => (
                  <option key={account.rib} value={account.rib}>
                    {account.rib} - Solde: {account.solde} MAD
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                className="form-control"
                id="rib"
                name="rib"
                value={formData.rib}
                onChange={handleChange}
                required
                readOnly
                style={{ backgroundColor: '#e9ecef' }}
              />
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="montant" className="form-label">Montant (MAD)</label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              id="montant"
              name="montant"
              value={formData.montant}
              onChange={handleChange}
              required
              min="0.01"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="ribDestinataire" className="form-label">RIB destinataire</label>
            <input
              type="text"
              className="form-control"
              id="ribDestinataire"
              name="ribDestinataire"
              value={formData.ribDestinataire}
              onChange={handleChange}
              required
              maxLength="24"
              minLength="24"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="motif" className="form-label">Motif (optionnel)</label>
            <textarea
              className="form-control"
              id="motif"
              name="motif"
              rows="3"
              value={formData.motif}
              onChange={handleChange}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Valider le virement</button>
        </form>
      </div>
    </>
  );
};

export default ClientTransfer;

