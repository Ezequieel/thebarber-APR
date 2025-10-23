import React from 'react';
import Navbar from './components/Navbar';
import Familia from './components/Familia';
import Testimonios from './components/Testimonios';
import Cierre from './components/Cierre';
import Beneficios from './components/Beneficios';
import WhatsAppButton from './components/WhatsAppButton';
import Productos from './components/Productos';

const Hero = () => {
  return (
    <section
      id="inicio"
      className="d-flex align-items-center"
      style={{
        minHeight: '100vh',
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.15)), url(https://i.ibb.co/FdyjM0c/menbarber.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center 1%',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <h1 className="hero-title" style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '30px',
              lineHeight: '1.2',
              textShadow: '3px 3px 8px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 0, 0, 0.6)'
            }}>
              Hecho para hombres, <br />
              <span style={{ color: '#dc2626' }}>hecho para vos.</span>
            </h1>
            <p className="hero-subtitle" style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
              color: '#ffffff',
              marginBottom: '40px',
              lineHeight: '1.6',
              textShadow: '2px 2px 6px rgba(0, 0, 0, 0.8), 0 0 15px rgba(0, 0, 0, 0.6)'
            }}>
              ¿Quieres iniciar en el mundo de la barbería o hacer crecer tu negocio?
            </p>
            <button
              className="btn btn-lg btn-cta hero-button"
              onClick={() => {
                document.getElementById('familia')?.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                backgroundColor: '#dc2626',
                color: 'white',
                fontWeight: 'bold',
                padding: '15px 40px',
                fontSize: '1.2rem',
                border: '2px solid #dc2626',
                transition: 'all 0.3s',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.5)',
                borderRadius: '8px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#dc2626';
                e.target.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#dc2626';
                e.target.style.color = 'white';
                e.target.style.transform = 'scale(1)';
              }}
            >
              Conocer más
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .hero-title {
          animation: fadeInUp 1s ease 0.3s both;
        }
        .hero-subtitle {
          animation: fadeInUp 1s ease 0.6s both;
        }
        .hero-button {
          animation: fadeInUp 1s ease 0.9s both;
        }
        .btn-cta {
          position: relative;
          overflow: hidden;
        }
        .btn-cta::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s;
        }
        .btn-cta:hover::before {
          left: 100%;
        }
      `}</style>
    </section>
  );
};

const Descripcion = () => {
  return (
    <section style={{
      backgroundColor: '#000',
      padding: '100px 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 20% 50%, rgba(220, 38, 38, 0.08) 0%, transparent 60%), radial-gradient(circle at 80% 50%, rgba(220, 38, 38, 0.05) 0%, transparent 60%)',
        pointerEvents: 'none'
      }}></div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center mb-5">
          <p style={{
            fontSize: '1rem',
            color: '#dc2626',
            fontWeight: '600',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '15px'
          }}>
            Nuestra Historia
          </p>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '800',
            color: 'white',
            marginBottom: '60px',
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            Sobre <span style={{ color: '#dc2626' }}>Nosotros</span>
          </h2>
        </div>
        <div className="row align-items-center justify-content-center g-5">
          <div className="col-12 col-md-6">
            <div style={{
              padding: '40px',
              backgroundColor: '#18181b',
              borderRadius: '20px',
              border: '2px solid #27272a',
              transition: 'all 0.4s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#dc2626';
              e.currentTarget.style.boxShadow = '0 10px 40px rgba(220, 38, 38, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#27272a';
              e.currentTarget.style.boxShadow = 'none';
            }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100px',
                height: '4px',
                background: 'linear-gradient(90deg, #dc2626, transparent)'
              }}></div>
              <p style={{
                fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
                color: '#d1d5db',
                lineHeight: '1.9',
                marginBottom: '25px',
                fontWeight: '400'
              }}>
                Somos un negocio en{' '}
                <span style={{
                  color: '#dc2626',
                  fontWeight: '700',
                  position: 'relative'
                }}>
                  El Salvador
                </span>{' '}
                dedicado a la venta y distribución de ceras para el cabello elaboradas con ingredientes{' '}
                <span style={{
                  color: '#dc2626',
                  fontWeight: '700'
                }}>
                  100% naturales
                </span>.
              </p>
              <p style={{
                fontSize: 'clamp(1rem, 1.6vw, 1.2rem)',
                color: '#9ca3af',
                lineHeight: '1.8',
                marginBottom: '30px'
              }}>
                Nos especializamos en ofrecer productos de alta calidad que cuidan la salud capilar mientras proporcionan el estilo perfecto que cada hombre busca.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {[
                  { icon: '✓', text: 'Ingredientes 100% naturales' },
                  { icon: '✓', text: 'Fabricación artesanal salvadoreña' },
                  { icon: '✓', text: 'Calidad premium garantizada' }
                ].map((feature, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    padding: '12px 0'
                  }}>
                    <div style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(220, 38, 38, 0.15)',
                      border: '2px solid #dc2626',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#dc2626',
                      fontWeight: 'bold',
                      fontSize: '1.1rem',
                      flexShrink: 0
                    }}>
                      {feature.icon}
                    </div>
                    <p style={{
                      color: 'white',
                      fontSize: '1.05rem',
                      margin: 0,
                      fontWeight: '500'
                    }}>
                      {feature.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-12 col-md-5 text-center">
            <div style={{
              position: 'relative',
              display: 'inline-block'
            }}>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '350px',
                height: '350px',
                background: 'radial-gradient(circle, rgba(220, 38, 38, 0.15) 0%, transparent 70%)',
                borderRadius: '50%',
                animation: 'pulse 3s ease-in-out infinite',
                zIndex: 0
              }}></div>
              <img
                src="https://i.ibb.co/PzcgnZ23/Logo-Barber-Blanco-Total-2.png"
                alt="The Barber Logo"
                style={{
                  maxWidth: '280px',
                  width: '100%',
                  height: 'auto',
                  position: 'relative',
                  zIndex: 1,
                  filter: 'drop-shadow(0 10px 30px rgba(220, 38, 38, 0.3))',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              />
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.8;
            transform: translate(-50%, -50%) scale(1.1);
          }
        }
      `}</style>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contacto" style={{ backgroundColor: '#000', padding: '60px 0 30px', borderTop: '1px solid #27272a' }}>
      <div className="container">
        <div className="row g-4 mb-5">
          <div className="col-12 col-md-4">
            <h4 style={{ color: '#dc2626', fontWeight: 'bold', fontSize: '1.3rem', marginBottom: '20px' }}>
              Dirección
            </h4>
            <p style={{ color: '#9ca3af', lineHeight: '1.8', marginBottom: '0' }}>
              <a
                href="https://www.google.com/maps/place/Jotaele+Creativo"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#9ca3af',
                  textDecoration: 'none',
                  transition: 'color 0.3s'
                }}
                onMouseEnter={(e) => e.target.style.color = '#dc2626'}
                onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
              >
                MQMH+RFJ, Paralela Blvr. Los Próceres-Oeste, San Salvador
              </a>
            </p>
          </div>
          <div className="col-12 col-md-4">
            <h4 style={{ color: '#dc2626', fontWeight: 'bold', fontSize: '1.3rem', marginBottom: '20px' }}>
              Sobre nosotros
            </h4>
            <p style={{ color: '#9ca3af', lineHeight: '1.8', marginBottom: '15px' }}>
              Somos un negocio en El Salvador dedicado a la venta y distribución de ceras para el cabello elaboradas con ingredientes 100% naturales.
            </p>
            <p style={{ color: '#9ca3af', lineHeight: '1.8', marginBottom: '5px' }}>
              <strong style={{ color: '#dc2626' }}>Correo:</strong>{' '}
              <a
                href="mailto:info@thebarbersv.com"
                style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseEnter={(e) => e.target.style.color = '#dc2626'}
                onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
              >
                info@thebarbersv.com
              </a>
            </p>
            <p style={{ color: '#9ca3af', lineHeight: '1.8', marginBottom: '15px' }}>
              <strong style={{ color: '#dc2626' }}>Teléfono:</strong>{' '}
              <a
                href="tel:+50379973272"
                style={{ color: '#9ca3af', textDecoration: 'none', transition: 'color 0.3s' }}
                onMouseEnter={(e) => e.target.style.color = '#dc2626'}
                onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
              >
                +503 7997-3272
              </a>
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a
                href="https://www.facebook.com/thebarbersv/?rdid=IVBvEidUBvpcoL7a"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#9ca3af', transition: 'color 0.3s' }}
                onMouseEnter={(e) => e.target.style.color = '#dc2626'}
                onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/thebarber_sv/?igsh=bXFnb3Y1cWVucnB1#"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#9ca3af', transition: 'color 0.3s' }}
                onMouseEnter={(e) => e.target.style.color = '#dc2626'}
                onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@the.barber3350"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#9ca3af', transition: 'color 0.3s' }}
                onMouseEnter={(e) => e.target.style.color = '#dc2626'}
                onMouseLeave={(e) => e.target.style.color = '#9ca3af'}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="col-12 col-md-4" id="distribuidores">
            <h4 style={{ color: '#dc2626', fontWeight: 'bold', fontSize: '1.3rem', marginBottom: '20px' }}>
              Conviértete en distribuidor
            </h4>
            <p style={{ color: '#9ca3af', marginBottom: '20px', lineHeight: '1.8' }}>
              Únete a nuestra red de distribuidores y haz crecer tu negocio.
            </p>
            <button
              className="btn"
              style={{
                backgroundColor: '#dc2626',
                color: 'white',
                fontWeight: 'bold',
                padding: '10px 30px',
                border: 'none',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#b91c1c'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#dc2626'}
            >
              Contactar
            </button>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #27272a', paddingTop: '30px' }}>
          <p style={{ textAlign: 'center', color: '#6b7280', margin: 0 }}>
            © 2025 The Barber. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const Home = () => {
  return (
    <div>
       <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');
        .navbar, 
        .navbar * {
          font-family: 'Poppins', sans-serif !important;
          font-size: 1.1rem !important;
        }
      `}</style>
      <Navbar />
      <Hero />
      <Productos />
      <Familia />
      <Testimonios />
      <Cierre />
      <Beneficios />
      <Descripcion />
      <Footer />
      <WhatsAppButton /> 
    </div>
  );
};

export default Home;