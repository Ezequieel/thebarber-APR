import React from 'react';

const Beneficios = () => {
  const beneficios = [
    {
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="3" width="15" height="13"></rect>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
          <circle cx="5.5" cy="18.5" r="2.5"></circle>
          <circle cx="18.5" cy="18.5" r="2.5"></circle>
        </svg>
      ),
      titulo: "Envíos a todo el país",
      descripcion: "Entrega garantizada a cualquier lugar del país.",
      badge: "Rápido"
    },
    {
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="1" x2="12" y2="23"></line>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      ),
      titulo: "Precios flexibles",
      descripcion: "Ofrecemos una variedad de opciones de precios.",
      badge: "Accesible"
    },
    {
      icon: (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      titulo: "Planes de distribuidor",
      descripcion: "Paquetes y planes exclusivos para distribuidores.",
      badge: "Exclusivo"
    }
  ];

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
        background: 'radial-gradient(circle at 50% 0%, rgba(220, 38, 38, 0.1) 0%, transparent 50%)',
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
            ¿Por qué elegirnos?
          </p>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '800',
            color: 'white',
            marginBottom: '20px',
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            Nuestros <span style={{ color: '#dc2626' }}>Beneficios</span>
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#9ca3af',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: '1.8'
          }}>
            Trabajamos para ofrecerte la mejor experiencia y servicio
          </p>
        </div>
        <div className="row g-4">
          {beneficios.map((beneficio, index) => (
            <div key={index} className="col-12 col-md-4">
              <div
                className="card h-100 text-center"
                style={{
                  backgroundColor: '#18181b',
                  border: '2px solid #27272a',
                  borderRadius: '20px',
                  padding: '45px 35px',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.borderColor = '#dc2626';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(220, 38, 38, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#27272a';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  backgroundColor: 'rgba(220, 38, 38, 0.15)',
                  color: '#dc2626',
                  padding: '5px 15px',
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  border: '1px solid rgba(220, 38, 38, 0.3)'
                }}>
                  {beneficio.badge}
                </div>
                <div style={{
                  position: 'absolute',
                  top: '-50px',
                  left: '-50px',
                  width: '150px',
                  height: '150px',
                  background: 'radial-gradient(circle, rgba(220, 38, 38, 0.1) 0%, transparent 70%)',
                  borderRadius: '50%',
                  pointerEvents: 'none'
                }}></div>
                <div className="card-body">
                  <div style={{
                    color: '#dc2626',
                    marginBottom: '30px',
                    display: 'flex',
                    justifyContent: 'center',
                    position: 'relative'
                  }}>
                    <div style={{
                      padding: '20px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(220, 38, 38, 0.1)',
                      border: '2px solid rgba(220, 38, 38, 0.2)',
                      transition: 'all 0.3s'
                    }}>
                      {beneficio.icon}
                    </div>
                  </div>
                  <h3 style={{
                    fontSize: '1.6rem',
                    fontWeight: '700',
                    color: 'white',
                    marginBottom: '15px',
                    letterSpacing: '0.5px'
                  }}>
                    {beneficio.titulo}
                  </h3>
                  <p style={{
                    color: '#d1d5db',
                    fontSize: '1.05rem',
                    lineHeight: '1.7',
                    margin: 0
                  }}>
                    {beneficio.descripcion}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Beneficios;