import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Bootstrap CSS */}
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" 
        rel="stylesheet"
      />
      
      {/* Bootstrap JS  */}
      <script 
        src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/js/bootstrap.bundle.min.js"
      />
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
        
        body {
          font-family: 'Poppins', sans-serif;
        }
        
        .nav-link-custom {
          position: relative;
          transition: all 0.3s ease;
        }
        
        .nav-link-custom::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 50%;
          width: 0;
          height: 2px;
          background: #dc2626;
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }
        
        .nav-link-custom:hover::after {
          width: 80%;
        }
      `}</style>
      
      <nav className="navbar navbar-expand-lg" style={{ 
        backgroundColor: 'transparent', 
        padding: '20px 0', 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        zIndex: 1000 
      }}>
        <div className="container">
          <a className="navbar-brand" href="/">
            <img 
              src="https://i.ibb.co/93SQb4SY/Logo-Barber-Blanco.png" 
              alt="The Barber Logo" 
              style={{ height: '80px' }}
            />
          </a>
          
          <button 
            className="navbar-toggler" 
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            style={{ borderColor: '#dc2626' }}
          >
            <span style={{ color: 'white', fontSize: '1.5rem' }}>☰</span>
          </button>

          <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-link nav-link-custom" href="/catalogo" style={{ 
                  color: 'white', 
                  fontWeight: '500', 
                  marginRight: '30px', 
                  fontSize: '1.1rem' 
                }}>
                  Catálogo
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link nav-link-custom" href="/distribuidores" style={{ 
                  color: 'white', 
                  fontWeight: '500', 
                  marginRight: '30px', 
                  fontSize: '1.1rem' 
                }}>
                  Distribuidores
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link nav-link-custom" href="/contacto" style={{ 
                  color: 'white', 
                  fontWeight: '500', 
                  marginRight: '30px', 
                  fontSize: '1.1rem' 
                }}>
                  Contacto
                </a>
              </li>
            </ul>
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a 
                  className="nav-link btn" 
                  href="/login" 
                  style={{ 
                    color: '#dc2626', 
                    border: '2px solid #dc2626', 
                    borderRadius: '5px',
                    padding: '10px 25px',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    backgroundColor: 'transparent',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#dc2626';
                    e.target.style.color = 'white';
                    e.target.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = '#dc2626';
                    e.target.style.transform = 'scale(1)';
                  }}
                >
                  Iniciar Sesión
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;