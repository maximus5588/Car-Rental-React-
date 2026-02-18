import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header';
import Footer from './Footer';

function LoginForm({ setIsAuthenticated }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === 'admin@gmail.com' && password === '123') {
      setIsAuthenticated(true);
      navigate('/FormPage');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundImage: 'url("/login.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily: 'Segoe UI, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Header />

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(8px)',
            padding: '40px',
            borderRadius: '12px',
            boxShadow: '0 0 20px rgba(0, 123, 255, 0.4)',
            width: '100%',
            maxWidth: '400px',
            color: 'white',
          }}
        >
          <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Login</h2>

          <div className="form-group mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                backgroundColor: 'rgba(255,255,255,0.8)',
                border: 'none',
                borderRadius: '6px',
              }}
            />
          </div>

          <div className="form-group mb-4">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                backgroundColor: 'rgba(255,255,255,0.8)',
                border: 'none',
                borderRadius: '6px',
              }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            style={{
              fontWeight: '600',
              backgroundColor: 'transparent',
              border: '2px solid white',
              borderRadius: '8px',
              fontSize: '1.1rem',
              color: 'white',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 123, 255, 0.8)';
              e.currentTarget.style.borderColor = 'rgba(0, 123, 255, 0.9)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = 'white';
            }}
          >
            Login
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
}

export default LoginForm;
