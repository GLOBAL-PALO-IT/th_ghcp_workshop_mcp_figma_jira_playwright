import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import EmissionFactors from './pages/EmissionFactors';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/emission-factors" replace />} />
          <Route path="dashboard" element={<div className="p-6">Dashboard Page</div>} />
          <Route path="emission-factors" element={<EmissionFactors />} />
          <Route path="data-query" element={<div className="p-6">Data Query Page</div>} />
          <Route path="currency" element={<div className="p-6">Currency Page</div>} />
          <Route path="account-management" element={<div className="p-6">Account Management Page</div>} />
          <Route path="notifications" element={<div className="p-6">Notifications Page</div>} />
          <Route path="settings" element={<div className="p-6">Settings Page</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
