import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import AgentDashboard from './components/AgentDashboard';
import ClientDashboard from './components/ClientDashboard';
import ClientTransfer from './components/ClientTransfer';
import CreateClient from './components/CreateClient';
import CreateAccount from './components/CreateAccount';
import ChangePassword from './components/ChangePassword';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/agent/dashboard"
            element={
              <PrivateRoute role="AGENT_GUICHET">
                <AgentDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/agent/create-client"
            element={
              <PrivateRoute role="AGENT_GUICHET">
                <CreateClient />
              </PrivateRoute>
            }
          />
          <Route
            path="/agent/create-account"
            element={
              <PrivateRoute role="AGENT_GUICHET">
                <CreateAccount />
              </PrivateRoute>
            }
          />
          <Route
            path="/client/dashboard"
            element={
              <PrivateRoute role="CLIENT">
                <ClientDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/client/transfer"
            element={
              <PrivateRoute role="CLIENT">
                <ClientTransfer />
              </PrivateRoute>
            }
          />
          <Route
            path="/change-password"
            element={
              <PrivateRoute>
                <ChangePassword />
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

