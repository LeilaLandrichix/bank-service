import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../services/api';

const CreateAccount = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    rib: '',
    clientNumeroIdentite: '',
    solde: '0'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
      const response = await api.post('/api/agent/bank-accounts', {
        ...formData,
        solde: parseFloat(formData.solde) || 0
      });
      setSuccess('Compte bancaire créé avec succès');
      setTimeout(() => {
        navigate('/agent/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.response?.data || 'Erreur lors de la création du compte');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Créer un nouveau compte bancaire</h2>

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
            <label htmlFor="rib" className="form-label">RIB (24 caractères) *</label>
            <input
              type="text"
              className="form-control"
              id="rib"
              name="rib"
              value={formData.rib}
              onChange={handleChange}
              required
              maxLength="24"
              minLength="24"
              pattern="[0-9]{24}"
            />
            <small className="form-text text-muted">Le RIB doit contenir exactement 24 chiffres</small>
          </div>
          <div className="mb-3">
            <label htmlFor="clientNumeroIdentite" className="form-label">Numéro d'identité du client *</label>
            <input
              type="text"
              className="form-control"
              id="clientNumeroIdentite"
              name="clientNumeroIdentite"
              value={formData.clientNumeroIdentite}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="solde" className="form-label">Solde initial (MAD)</label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              id="solde"
              name="solde"
              value={formData.solde}
              onChange={handleChange}
              min="0"
            />
          </div>
          <button type="submit" className="btn btn-primary">Créer le compte</button>
          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => navigate('/agent/dashboard')}
          >
            Annuler
          </button>
        </form>
      </div>
    </>
  );
};

export default CreateAccount;

