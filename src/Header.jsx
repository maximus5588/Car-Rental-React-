import React from 'react';

function Header() {
  return (
    <header
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(8px)',
        padding: '15px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '500',
        fontSize: '1.1rem',
        position: 'relative',
      }}
    >
      <div style={{ position: 'absolute', left: '20px', display: 'flex', alignItems: 'center' }}>
        <img src="/logo.png" alt="Elite Car Rentals Logo" style={{ height: '40px', marginRight: '10px' }} />
        <span style={{ color: 'white', fontWeight: '600', fontSize: '1.2rem', userSelect: 'none' }}>
          Elite Car Rentals
        </span>
      </div>
      <div className="marquee-container" style={{ flex: 1, textAlign: 'center', color: 'white' }}>
        <div className="marquee-text" style={{ userSelect: 'none' }}>
          Welcome to Elite Car Rentals – Luxury and Comfort at Your Fingertips
        </div>
      </div>
    </header>
  );
}

export default Header;
