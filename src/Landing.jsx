import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header';
import Footer from './Footer';

function Landing() {
  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/loginForm');
    }, 2000);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundImage: 'url("/Bgimg.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Segoe UI, sans-serif',
        color: 'white',
      }}
    >
      <Header />

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <button
          disabled={isLoading}
          onClick={handleClick}
          style={{
            fontWeight: '600',
            width: '100px',
            height: '60px',
            backgroundColor: 'transparent',
            border: '2px solid white',
            borderRadius: '8px',
            fontSize: '1.1rem',
            color: 'white',
            boxShadow: isLoading ? 'none' : '0 0 10px rgba(255, 255, 255, 0.3)',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.target.style.boxShadow = '0 0 20px rgba(0, 123, 255, 0.8)';
              e.target.style.borderColor = 'rgba(0, 123, 255, 0.9)';
              e.target.style.transform = 'scale(1.05)';
            }
          }}
          onMouseLeave={(e) => {
            if (!isLoading) {
              e.target.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.3)';
              e.target.style.borderColor = 'white';
              e.target.style.transform = 'scale(1)';
            }
          }}
        >
          {isLoading ? 'Loading…' : 'Login'}
        </button>
      </div>

      <Footer />
    </div>
  );
}

export default Landing;
