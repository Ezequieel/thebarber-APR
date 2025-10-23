import React, { useState } from 'react';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';

const CatalogoPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const productos = [
    // CERAS
    {
      id: 1,
      nombre: 'Cera Antigua Roma',
      descripcion: 'Imagina el poder de Roma en cada peinado.',
      imagen: 'https://i.ibb.co/Gv2T39Pt/EQTIQUETA-CERA-ANTIGUA-ROMA.png',
      categoria: 'ceras',
      destacado: true
    },
    {
      id: 2,
      nombre: 'Cera Cubre Canas',
      descripcion: 'Controla las canas, domina tu estilo.',
      imagen: 'https://i.ibb.co/fVwVRDQ5/EQTIQUETA-CERA-CUBRE-CANAS.png',
      categoria: 'ceras',
      destacado: false
    },
    {
      id: 3,
      nombre: 'Cera La Doña',
      descripcion: 'Cada peinado será tu mejor corona.',
      imagen: 'https://i.ibb.co/rfchf0Cc/EQTIQUETA-CERA-DAMA-LA-DO-A.png',
      categoria: 'ceras',
      destacado: false
    },
    {
      id: 4,
      nombre: 'Cera Poseidon',
      descripcion: 'El dominio de tu estilo, inspirado en la grandeza de un dios.',
      imagen: 'https://i.ibb.co/nq2VKHLh/EQTIQUETA-CERA-POSEIDON.png',
      categoria: 'ceras',
      destacado: true
    },
    {
      id: 5,
      nombre: 'Cera Halloween 🕸️',
      descripcion: 'Despierta tu lado más audaz con un acabado firme y duradero.',
      imagen: 'https://i.ibb.co/rKGt7rSY/EQTIQUETA-CERA-HALLOWEEN-ES.png',
      categoria: 'ceras',
      nuevo: true,
      destacado: false
    },
    {
      id: 6,
      nombre: 'Cera Bubblegum 🍬',
      descripcion: 'Dulce fragancia y fijación media para un look fresco y juvenil.',
      imagen: 'https://i.ibb.co/QvfLQgXJ/EQTIQUETA-CERA-BUBLEGUM.png',
      categoria: 'ceras',
      nuevo: true,
      destacado: false
    },
    {
      id: 7,
      nombre: 'Cera Urbana',
      descripcion: '¡Estilo y resistencia en cada movimiento!',
      imagen: 'https://i.ibb.co/mVkJ2Qzn/EQTIQUETA-CERA-URBANA.png',
      categoria: 'ceras',
      destacado: false
    },
    {
      id: 8,
      nombre: 'Spider Cream Texturizada 🕸️',
      descripcion: 'Texturiza tu cabello con efecto telaraña y control profesional.',
      imagen: 'https://i.ibb.co/nMxP5CwS/SPIDER-CREAM-TEXTURIZADA-ETIQUETA.png',
      categoria: 'ceras',
      nuevo: true,
      destacado: true
    },
    {
      id: 9,
      nombre: 'Cera Selva Negra 🌿',
      descripcion: 'Aroma intenso y fijación fuerte para un estilo salvaje y definido.',
      imagen: 'https://i.ibb.co/Fq4x9kqM/EQTIQUETA-CERA-SELVA-NEGRA.png',
      categoria: 'ceras',
      nuevo: true,
      destacado: false
    },
    {
      id: 10,
      nombre: 'Cera Sky Blue',
      descripcion: 'Para hombres que mueven el mundo, sin perder el estilo.',
      imagen: 'https://i.ibb.co/Xr4m93qn/EQTIQUETA-CERA-SKY-BLUE.png',
      categoria: 'ceras',
      destacado: true
    },
    
    // MINOXIDIL
    {
      id: 11,
      nombre: 'Minoxidil Eucalipto',
      descripcion: 'Esta fórmula combina el minoxidil con la propiedad purificadora del eucalipto.',
      imagen: 'https://i.ibb.co/jP1PTZsM/minoxidil-ecualipto.jpg',
      categoria: 'minoxidil',
      destacado: true
    },
    {
      id: 12,
      nombre: 'Minoxidil Menta',
      descripcion: 'Esta combinación mejora la circulación sanguínea, refresca y calma la piel.',
      imagen: 'https://i.ibb.co/R8zbxFw/minoxidil-menta.jpg',
      categoria: 'minoxidil',
      destacado: true
    },
    {
      id: 13,
      nombre: 'Minoxidil Romero',
      descripcion: 'Esta fórmula combina el romero, que actúa como un potente antioxidante.',
      imagen: 'https://i.ibb.co/zW50g6w4/minoxidil-romero.jpg',
      categoria: 'minoxidil',
      destacado: true
    },
    
    // AFTER SHAVE
    {
      id: 14,
      nombre: 'After Shave Artico',
      descripcion: 'Calma y refresca tu piel después del afeitado con aroma artico.',
      imagen: 'https://i.ibb.co/rK50p0W5/After-Shave-Artico.png',
      categoria: 'aftershave',
      destacado: true
    },
    {
      id: 15,
      nombre: 'After Arandano',
      descripcion: 'Sensación ultra refrescante con extracto natural de arandano.',
      imagen: 'https://i.ibb.co/VWJbTTtc/After-Shave-Arandano.png',
      categoria: 'aftershave',
      nuevo: true,
      destacado: false
    },
    
    // SHAVING GEL
    {
      id: 16,
      nombre: 'Shaving Gel',
      descripcion: 'Hidrata y humecta para barba gruesa',
      imagen: 'https://i.ibb.co/SCXpKb3/Shaving-Gel.png',
      categoria: 'shavinggel',
      destacado: true
    }
  ];

  const categorias = [
    { id: 'todas', nombre: 'Todos los Productos', icon: '🎯' },
    { id: 'ceras', nombre: 'Ceras', icon: '💈' },
    { id: 'minoxidil', nombre: 'Minoxidil', icon: '💊' },
    { id: 'aftershave', nombre: 'After Shave', icon: '🧴' },
    { id: 'shavinggel', nombre: 'Shaving Gel', icon: '🪒' },
    { id: 'destacadas', nombre: 'Destacados', icon: '⭐' }
  ];

  const productosFiltrados = productos.filter(producto => {
    if (selectedCategory === 'todas') return true;
    if (selectedCategory === 'destacadas') return producto.destacado;
    return producto.categoria === selectedCategory;
  });

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh' }}>
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" 
        rel="stylesheet"
      />
      <link 
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap" 
        rel="stylesheet"
      />

      <style>{`
        body {
          font-family: 'Poppins', sans-serif;
        }

        .product-card-catalogo {
          border-radius: 25px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          background: #18181b;
          border: 2px solid #27272a;
          position: relative;
          height: 100%;
          cursor: pointer;
        }

        .product-card-catalogo:hover {
          transform: translateY(-15px);
          border-color: #dc2626;
          box-shadow: 0 20px 60px rgba(220, 38, 38, 0.4);
        }

        .product-image-container {
          width: 100%;
          height: 320px;
          background: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px;
          position: relative;
          overflow: hidden;
        }

        .product-image-container::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at center, rgba(220, 38, 38, 0.1) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .product-card-catalogo:hover .product-image-container::after {
          opacity: 1;
        }

        .product-image {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          transition: transform 0.5s ease;
          position: relative;
          z-index: 1;
          filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5));
        }

        .product-card-catalogo:hover .product-image {
          transform: scale(1.1) rotate(5deg);
        }

        .nuevo-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: white;
          padding: 8px 20px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          z-index: 2;
          box-shadow: 0 4px 15px rgba(220, 38, 38, 0.5);
          animation: pulse-badge 2s ease-in-out infinite;
        }

        @keyframes pulse-badge {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .destacado-badge {
          position: absolute;
          top: 20px;
          left: 20px;
          background: rgba(255, 215, 0, 0.2);
          border: 2px solid #ffd700;
          color: #ffd700;
          padding: 6px 15px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          z-index: 2;
        }

        .filter-btn {
          padding: 12px 30px;
          border: 2px solid #27272a;
          background: transparent;
          color: #9ca3af;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1rem;
          transition: all 0.3s ease;
          cursor: pointer;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-btn:hover {
          border-color: #dc2626;
          color: #dc2626;
          transform: translateY(-2px);
        }

        .filter-btn.active {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          border-color: #dc2626;
          color: white;
          box-shadow: 0 4px 15px rgba(220, 38, 38, 0.4);
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>

      {/* Navbar */}
      <Navbar />

      {/* Header del Catálogo */}
      <section style={{
        background: 'linear-gradient(180deg, rgba(220, 38, 38, 0.1) 0%, transparent 100%)',
        padding: '180px 0 80px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 50% 0%, rgba(220, 38, 38, 0.15) 0%, transparent 60%)',
          pointerEvents: 'none'
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="text-center">
            <p style={{
              fontSize: '1rem',
              color: '#dc2626',
              fontWeight: '600',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: '20px'
            }}>
              Productos Premium
            </p>
            <h1 style={{
              fontSize: 'clamp(3rem, 8vw, 5rem)',
              fontWeight: '800',
              color: 'white',
              marginBottom: '25px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              lineHeight: '1.1'
            }}>
              Catálogo <span style={{ color: '#dc2626' }}>Completo</span>
            </h1>
            <p style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
              color: '#d1d5db',
              maxWidth: '800px',
              margin: '0 auto 40px',
              lineHeight: '1.8'
            }}>
              Descubre nuestra línea completa de productos profesionales para el cuidado y estilo del cabello masculino
            </p>

            {/* Imagen de productos */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '30px'
            }}>
              <img 
                src="https://i.ibb.co/QjvHtqFC/1000218540.png"
                alt="Productos The Barber"
                style={{
                  maxWidth: '500px',
                  width: '100%',
                  height: 'auto',
                  borderRadius: '15px',
                  opacity: '0.9',
                  transition: 'all 0.3s ease',
                  filter: 'drop-shadow(0 10px 30px rgba(220, 38, 38, 0.3))'
                }}
                onMouseEnter={(e) => {
                  e.target.style.opacity = '1';
                  e.target.style.transform = 'scale(1.02)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.opacity = '0.9';
                  e.target.style.transform = 'scale(1)';
                }}
              />
            </div>

            {/* Contador de productos */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 30px',
              background: 'rgba(220, 38, 38, 0.1)',
              border: '2px solid rgba(220, 38, 38, 0.3)',
              borderRadius: '50px',
              color: '#dc2626',
              fontWeight: '600',
              fontSize: '1rem'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 7h-9"></path>
                <path d="M14 17H5"></path>
                <circle cx="17" cy="17" r="3"></circle>
                <circle cx="7" cy="7" r="3"></circle>
              </svg>
              {productosFiltrados.length} {productosFiltrados.length === 1 ? 'Producto' : 'Productos'}
            </div>
          </div>
        </div>
      </section>

      {/* Filtros */}
      <section style={{ padding: '40px 0', backgroundColor: '#000' }}>
        <div className="container">
          <div style={{
            display: 'flex',
            gap: '15px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            padding: '20px',
            background: '#0a0a0a',
            borderRadius: '20px',
            border: '1px solid #27272a'
          }}>
            {categorias.map((categoria) => (
              <button
                key={categoria.id}
                className={`filter-btn ${selectedCategory === categoria.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(categoria.id)}
              >
                <span>{categoria.icon}</span>
                {categoria.nombre}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de Productos */}
      <section style={{ padding: '60px 0 100px', backgroundColor: '#000' }}>
        <div className="container">
          <div className="row g-4">
            {productosFiltrados.map((producto, index) => (
              <div 
                key={producto.id} 
                className="col-12 col-sm-6 col-lg-4 col-xl-3 fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div 
                  className="product-card-catalogo"
                  onMouseEnter={() => setHoveredProduct(producto.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  {/* Badges */}
                  {producto.nuevo && <div className="nuevo-badge">Nuevo</div>}
                  {producto.destacado && !producto.nuevo && (
                    <div className="destacado-badge">⭐ Destacado</div>
                  )}

                  {/* Imagen del producto */}
                  <div className="product-image-container">
                    <img 
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="product-image"
                    />
                  </div>

                  {/* Información del producto */}
                  <div style={{ padding: '25px' }}>
                    <h3 style={{
                      fontSize: '1.35rem',
                      fontWeight: '700',
                      color: 'white',
                      marginBottom: '12px',
                      lineHeight: '1.3',
                      transition: 'color 0.3s ease'
                    }}>
                      {producto.nombre}
                    </h3>
                    <p style={{
                      color: '#9ca3af',
                      fontSize: '0.95rem',
                      lineHeight: '1.6',
                      marginBottom: '20px',
                      minHeight: '60px'
                    }}>
                      {producto.descripcion}
                    </p>

                    {/* Botón de contacto */}
                    <button
                      style={{
                        width: '100%',
                        padding: '12px',
                        background: hoveredProduct === producto.id 
                          ? 'linear-gradient(135deg, #dc2626, #b91c1c)' 
                          : 'transparent',
                        border: '2px solid #dc2626',
                        borderRadius: '10px',
                        color: 'white',
                        fontWeight: '600',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.05)';
                        e.target.style.boxShadow = '0 4px 20px rgba(220, 38, 38, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      Consultar Precio
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mensaje si no hay productos */}
          {productosFiltrados.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '80px 20px',
              color: '#9ca3af'
            }}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ margin: '0 auto 20px' }}>
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              <h3 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '10px' }}>
                No se encontraron productos
              </h3>
              <p>Intenta con otra categoría</p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action Final */}
      <section style={{
        background: 'linear-gradient(180deg, #000 0%, rgba(220, 38, 38, 0.05) 50%, #000 100%)',
        padding: '80px 0',
        borderTop: '1px solid #27272a'
      }}>
        <div className="container text-center">
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '700',
            color: 'white',
            marginBottom: '20px'
          }}>
            ¿Listo para hacer tu pedido?
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#9ca3af',
            marginBottom: '40px',
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}>
            Contáctanos y obtén los mejores precios para distribuidores
          </p>
          <button
            style={{
              padding: '18px 50px',
              background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
              border: '2px solid #dc2626',
              borderRadius: '50px',
              color: 'white',
              fontWeight: '700',
              fontSize: '1.2rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              boxShadow: '0 4px 20px rgba(220, 38, 38, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05) translateY(-2px)';
              e.target.style.boxShadow = '0 8px 30px rgba(220, 38, 38, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1) translateY(0)';
              e.target.style.boxShadow = '0 4px 20px rgba(220, 38, 38, 0.4)';
            }}
          >
            Contactar Ahora
          </button>
        </div>
      </section>
       <WhatsAppButton /> 
    </div>
  );
};

export default CatalogoPage;