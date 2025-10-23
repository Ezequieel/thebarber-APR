import React, { useState } from 'react';

const Productos = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const productos = [
    {
      nombre: 'Ceras',
      imagen: 'https://i.ibb.co/8L18swqT/ceras-1.png',
      link: '#ceras',
      descripcion: 'Fijación profesional'
    },
    {
      nombre: 'After Shave',
      imagen: 'https://i.ibb.co/S48kfjpK/sahving.png',
      link: '#aftershave',
      descripcion: 'Refresca y cuida tu piel'
    },
    {
      nombre: 'Minoxidil',
      imagen: 'https://i.ibb.co/nsm9shvr/minoxidil-2.png',
      link: '#minoxidil',
      descripcion: 'Fortalece el crecimiento'
    },
    {
      nombre: 'Shaving Gel',
      imagen: 'https://i.ibb.co/jZgzgBGw/shaving.png',
      link: '#shaving-gel',
      descripcion: 'Afeitado suave y preciso'
    },
    {
      nombre: 'Ver Catálogo',
      imagen: null,
      link: '/catalogo',
      isSpecial: true,
      descripcion: 'Descubre más productos'
    }
  ];

  return (
    <>
      <style>{`
        .product-card {
          border-radius: 24px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
          background: linear-gradient(145deg, #ffffff 0%, #f8f8f8 100%);
          border: 2px solid rgba(220, 38, 38, 0.1);
          height: 100%;
          position: relative;
          backdrop-filter: blur(10px);
        }
        .product-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 20px 60px rgba(220, 38, 38, 0.5), 0 0 0 3px rgba(220, 38, 38, 0.3);
          border-color: #dc2626;
        }
        .product-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          transition: left 0.6s ease;
          z-index: 2;
          pointer-events: none;
        }
        .product-card:hover::before {
          left: 100%;
        }
        .product-card-img-wrapper {
          width: 100%;
          height: 240px;
          overflow: hidden;
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%);
          position: relative;
        }
        .product-card-img-wrapper::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, transparent 40%, rgba(220, 38, 38, 0.15) 100%);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .product-card:hover .product-card-img-wrapper::after {
          opacity: 1;
        }
        .product-card-img-wrapper::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0);
          width: 80%;
          height: 80%;
          background: radial-gradient(circle, rgba(220, 38, 38, 0.2) 0%, transparent 70%);
          border-radius: 50%;
          transition: transform 0.5s ease;
          z-index: 1;
        }
        .product-card:hover .product-card-img-wrapper::before {
          transform: translate(-50%, -50%) scale(1);
        }
        .product-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          filter: brightness(0.95);
        }
        .product-card:hover .product-card-img {
          transform: scale(1.15);
          filter: brightness(1.1);
        }
        .product-card-label {
          background: linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%);
          padding: 28px 20px;
          text-align: center;
          position: relative;
        }
        .product-card-label::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #dc2626, transparent);
          transform: scaleX(0);
          transition: transform 0.5s ease;
        }
        .product-card:hover .product-card-label::before {
          transform: scaleX(1);
        }
        .product-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #1a1a1a;
          margin: 0;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s ease;
        }
        .product-card:hover .product-card-title {
          color: #dc2626;
          letter-spacing: 2px;
        }
        .product-card-special {
          background: linear-gradient(145deg, #0a0a0a 0%, #1a1a1a 100%);
          border: 2px solid #dc2626;
          box-shadow: 0 8px 40px rgba(220, 38, 38, 0.5);
        }
        .product-card-special::before {
          background: linear-gradient(90deg, transparent, rgba(220, 38, 38, 0.3), transparent);
        }
        .product-card-special:hover {
          box-shadow: 0 20px 70px rgba(220, 38, 38, 0.8), 0 0 0 4px rgba(220, 38, 38, 0.5), inset 0 0 60px rgba(220, 38, 38, 0.1);
          border-color: #ff4444;
        }
        .product-card-special .product-card-img-wrapper {
          background: linear-gradient(135deg, #1a1a1a 0%, #000 50%, #1a1a1a 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .product-card-special .product-card-img-wrapper::after {
          background: linear-gradient(180deg, transparent 40%, rgba(220, 38, 38, 0.3) 100%);
        }
        .product-card-special .product-card-label {
          background: linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%);
        }
        .product-card-special .product-card-label::before {
          background: linear-gradient(90deg, transparent, #dc2626, #ff4444, #dc2626, transparent);
          height: 3px;
        }
        .product-card-special .product-card-title {
          color: white;
          font-size: 1.1rem;
        }
        .product-card-special:hover .product-card-title {
          color: #ff4444;
          text-shadow: 0 0 20px rgba(220, 38, 38, 0.8);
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
      
      <section id="catalogo" style={{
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
          background: 'radial-gradient(circle at 20% 50%, rgba(220, 38, 38, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(220, 38, 38, 0.05) 0%, transparent 50%)',
          pointerEvents: 'none'
        }}></div>
        <div className="container-fluid px-5" style={{ position: 'relative', zIndex: 1 }}>
          <div className="text-center mb-5">
            <p style={{
              fontSize: '1rem',
              color: '#dc2626',
              fontWeight: '600',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: '15px'
            }}>
              Calidad Premium
            </p>
            <h2 style={{
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: '800',
              color: 'white',
              textAlign: 'center',
              marginBottom: '20px',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}>
              Nuestros <span style={{ color: '#dc2626' }}>Productos</span>
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: '#9ca3af',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: '1.8'
            }}>
              Ingredientes naturales para resultados profesionales
            </p>
          </div>
          <div className="row g-4 justify-content-center mb-5">
            {productos.map((producto, index) => (
              <div
                key={index}
                className="col-12 col-sm-6 col-md-4 col-lg-2"
                style={{ minWidth: '240px', maxWidth: '280px' }}
              >
                <a
                  href={producto.link}
                  style={{ textDecoration: 'none', display: 'block' }}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <div
                    className={`product-card ${producto.isSpecial ? 'product-card-special' : ''}`}
                    style={{
                      transform: activeIndex === index ? 'translateY(-10px)' : 'translateY(0)',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                  >
                    <div className="product-card-img-wrapper">
                      {producto.imagen ? (
                        <img
                          src={producto.imagen}
                          alt={producto.nombre}
                          className="product-card-img"
                        />
                      ) : (
                        <div style={{
                          fontSize: '4rem',
                          color: '#dc2626',
                          fontWeight: 'bold',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          height: '100%',
                          flexDirection: 'column',
                          gap: '10px'
                        }}>
                          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                          </svg>
                          <span style={{ fontSize: '0.9rem', fontWeight: '600', letterSpacing: '1px' }}>
                            CATÁLOGO
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="product-card-label">
                      <h3 className="product-card-title" style={{
                        marginBottom: '8px'
                      }}>
                        {producto.nombre}
                      </h3>
                      <p style={{
                        fontSize: '0.85rem',
                        color: producto.isSpecial ? '#9ca3af' : '#6b7280',
                        margin: 0,
                        fontWeight: '400'
                      }}>
                        {producto.descripcion}
                      </p>
                    </div>
                    <div style={{
                      position: 'absolute',
                      bottom: '0',
                      left: '0',
                      right: '0',
                      height: '3px',
                      background: '#dc2626',
                      transform: activeIndex === index ? 'scaleX(1)' : 'scaleX(0)',
                      transition: 'transform 0.3s ease'
                    }}></div>
                  </div>
                </a>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '60px' }}>
            <a href="/catalogo" style={{ textDecoration: 'none' }}>
              <button
                className="btn btn-lg btn-cta"
                style={{
                  backgroundColor: '#dc2626',
                  color: 'white',
                  fontWeight: 'bold',
                  padding: '18px 60px',
                  fontSize: '1.2rem',
                  border: '2px solid #dc2626',
                  transition: 'all 0.3s',
                  borderRadius: '10px',
                  boxShadow: '0 4px 20px rgba(220, 38, 38, 0.3)',
                  position: 'relative',
                  overflow: 'hidden'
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
                Ver Catálogo Completo
              </button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Productos;