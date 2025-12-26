import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../services/api';

const CreateClient = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    numeroIdentite: '',
    dateAnniversaire: '',
    adresseMail: '',
    adressePostale: ''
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
      const response = await api.post('/api/agent/clients', formData);
      setSuccess('Client créé avec succès. Les identifiants ont été envoyés par email.');
      setTimeout(() => {
        navigate('/agent/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.response?.data || 'Erreur lors de la création du client');
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Ajouter un nouveau client</h2>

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
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="nom" className="form-label">Nom *</label>
              <input
                type="text"
                className="form-control"
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label htmlFor="prenom" className="form-label">Prénom *</label>
              <input
                type="text"
                className="form-control"
                id="prenom"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="mb-3">
            <label htmlFor="numeroIdentite" className="form-label">Numéro d'identité *</label>
            <input
              type="text"
              className="form-control"
              id="numeroIdentite"
              name="numeroIdentite"
              value={formData.numeroIdentite}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="dateAnniversaire" className="form-label">Date d'anniversaire *</label>
            <input
              type="date"
              className="form-control"
              id="dateAnniversaire"
              name="dateAnniversaire"
              value={formData.dateAnniversaire}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="adresseMail" className="form-label">Adresse email *</label>
            <input
              type="email"
              className="form-control"
              id="adresseMail"
              name="adresseMail"
              value={formData.adresseMail}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="adressePostale" className="form-label">Adresse postale *</label>
            <textarea
              className="form-control"
              id="adressePostale"
              name="adressePostale"
              rows="3"
              value={formData.adressePostale}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Créer le client</button>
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

export default CreateClient;

