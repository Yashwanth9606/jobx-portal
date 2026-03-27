import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import JobBoard from './pages/JobBoard';

function App() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <BrowserRouter>
      <nav className="navbar glass-panel" style={{ margin: '1rem 3rem', borderRadius: '16px' }}>
        <Link to="/" className="brand-logo">
          🚀 JobX Portal
        </Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/jobs">Discover Jobs</Link>
          {token ? (
            <div className="user-info">
              <span className="user-badge">{user?.name} ({user?.role})</span>
              <button onClick={logout} className="btn btn-outline">Logout</button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/login" className="btn btn-outline" style={{ textDecoration: 'none' }}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ textDecoration: 'none' }}>Get Started</Link>
            </div>
          )}
        </div>
      </nav>
      
      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/jobs/*" element={<JobBoard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
