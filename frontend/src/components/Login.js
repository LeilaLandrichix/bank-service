import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const result = await login(username, password);
    
    if (result.success) {
      const role = localStorage.getItem('role');
      if (role === 'AGENT_GUICHET') {
        navigate('/agent/dashboard');
      } else {
        navigate('/client/dashboard');
      }
    } else {
      setError(result.message || 'Login ou mot de passe erronés');
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div className="card" style={{ width: '400px', borderRadius: '15px' }}>
        <div className="card-body p-4">
          <div className="text-center mb-4">
            <h2 className="bank-primary mb-2">🏦 Majd & Leila Bank</h2>
            <h4>Connexion</h4>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">
                Nom d'utilisateur
              </label>
              <input
                type="text"
                className="form-control"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Mot de passe
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Se connecter
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

