import React from 'react';
import Navbar from './Navbar';

const AgentDashboard = () => {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Tableau de bord Agent</h2>
        <p className="lead">Bienvenue dans l'espace agent de Majd & Leila Bank</p>

        <div className="row mt-5">
          <div className="col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-body text-center">
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>👤</div>
                <h4>Ajouter un nouveau client</h4>
                <p>Créer un nouveau compte client avec génération automatique des identifiants</p>
                <a href="/agent/create-client" className="btn btn-primary">
                  Accéder
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-body text-center">
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>💳</div>
                <h4>Nouveau compte bancaire</h4>
                <p>Créer un nouveau compte bancaire pour un client existant</p>
                <a href="/agent/create-account" className="btn btn-primary">
                  Accéder
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AgentDashboard;

