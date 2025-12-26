import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <Link className="navbar-brand bank-primary fw-bold" to="/">
          🏦 Majd & Leila Bank
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {user?.role === 'AGENT_GUICHET' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/agent/dashboard">
                    Tableau de bord
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/agent/create-client">
                    Nouveau client
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/agent/create-account">
                    Nouveau compte
                  </Link>
                </li>
              </>
            )}
            {user?.role === 'CLIENT' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/client/dashboard">
                    Tableau de bord
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/client/transfer">
                    Nouveau virement
                  </Link>
                </li>
              </>
            )}
            <li className="nav-item">
              <Link className="nav-link" to="/change-password">
                Changer mot de passe
              </Link>
            </li>
            <li className="nav-item">
              <button className="btn btn-link nav-link" onClick={handleLogout}>
                Déconnexion
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

