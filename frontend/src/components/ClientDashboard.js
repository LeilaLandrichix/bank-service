import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import api from '../services/api';

const ClientDashboard = () => {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [selectedRib, setSelectedRib] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, [selectedRib]);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const params = selectedRib ? { rib: selectedRib } : {};
      const response = await api.get('/api/client/dashboard', { params });
      setDashboard(response.data);
      if (!selectedRib && response.data.bankAccounts?.length > 0) {
        setSelectedRib(response.data.rib);
      }
      setError('');
    } catch (err) {
      setError(err.response?.data || 'Erreur lors du chargement du tableau de bord');
    } finally {
      setLoading(false);
    }
  };

  const handleAccountChange = (e) => {
    setSelectedRib(e.target.value);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mt-4">
          <div className="d-flex justify-content-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Chargement...</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Tableau de bord</h2>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {dashboard && (
          <>
            {dashboard.bankAccounts && dashboard.bankAccounts.length > 1 && (
              <div className="mb-3">
                <label htmlFor="accountSelect" className="form-label">Sélectionner un compte</label>
                <select
                  className="form-select"
                  id="accountSelect"
                  value={selectedRib}
                  onChange={handleAccountChange}
                >
                  {dashboard.bankAccounts.map((account) => (
                    <option key={account.rib} value={account.rib}>
                      {account.rib} - Solde: {account.solde} MAD
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="account-card">
              <h3>RIB: {dashboard.rib}</h3>
              <h1 className="mt-3">Solde: {dashboard.solde} MAD</h1>
            </div>

            <h4 className="mb-3">Dernières opérations</h4>
            {dashboard.operations && dashboard.operations.length > 0 ? (
              <div>
                {dashboard.operations.map((operation) => (
                  <div
                    key={operation.id}
                    className={`card mb-2 ${
                      operation.type === 'DEBIT' ? 'operation-debit' : 'operation-credit'
                    }`}
                  >
                    <div className="card-body">
                      <div className="d-flex justify-content-between">
                        <div>
                          <strong>{operation.intitule}</strong>
                          <br />
                          <small className="text-muted">
                            {new Date(operation.dateOperation).toLocaleString('fr-FR')}
                          </small>
                        </div>
                        <div className="text-end">
                          <span
                            className={operation.type === 'DEBIT' ? 'text-danger' : 'text-success'}
                          >
                            {operation.type === 'DEBIT' ? '-' : '+'} {operation.montant} MAD
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="alert alert-info">Aucune opération disponible</div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default ClientDashboard;

