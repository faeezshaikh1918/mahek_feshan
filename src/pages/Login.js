import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

export default function Login({ setIsLoggedIn }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) { setError('Please fill all fields'); return; }
    if (mode === 'signup' && !form.name) { setError('Please enter your name'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
      navigate('/');
    }, 1500);
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-circle" style={{ '--delay': `${i * 0.5}s`, '--size': `${100 + i * 50}px`, '--x': `${i * 12}%`, '--y': `${i * 10}%` }}></div>
        ))}
      </div>

      <div className="login-container">
        <div className="login-brand">
          <img src="/logo.png" alt="Mahek Fashion" />
          <h2>Mahek Fashion</h2>
          <p>Your Ethnic Fashion Destination</p>
        </div>

        <div className="login-card">
          <div className="mode-tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
            <button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Sign Up</button>
          </div>

          <h3>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
          <p className="login-sub">{mode === 'login' ? 'Login to continue shopping' : 'Join Mahek Fashion today'}</p>

          {error && <div className="error-msg">{error}</div>}

          <form onSubmit={handleSubmit} className="login-form">
            {mode === 'signup' && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
              </div>
            )}
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
              />
            </div>

            {mode === 'login' && (
              <div className="forgot-link">
                <a href="#!">Forgot Password?</a>
              </div>
            )}

            <button type="submit" className={`submit-btn ${loading ? 'loading' : ''}`} disabled={loading}>
              {loading ? (
                <span className="spinner"></span>
              ) : (
                mode === 'login' ? 'Login to Account' : 'Create Account'
              )}
            </button>
          </form>

          <div className="login-divider"><span>or continue with</span></div>

          <div className="social-btns">
            <button className="social-btn google-btn" onClick={() => { setIsLoggedIn(true); navigate('/'); }}>
              <span>G</span> Google
            </button>
            <button className="social-btn phone-btn" onClick={() => { setIsLoggedIn(true); navigate('/'); }}>
              <span>📱</span> Phone
            </button>
          </div>

          <p className="switch-mode">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
              {mode === 'login' ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>

        <Link to="/" className="back-home">← Back to Home</Link>
      </div>
    </div>
  );
}
