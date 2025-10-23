import React from 'react';

const Familia = () => {
  const pasos = [
    {
      numero: '01',
      titulo: 'Haz Click en el Botón',
      descripcion: 'Presiona "Quiero ser distribuidor" para comenzar tu solicitud',
      icono: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
          <polyline points="10 17 15 12 10 7"></polyline>
          <line x1="15" y1="12" x2="3" y2="12"></line>
        </svg>
      )
    },
    {
      numero: '02',
      titulo: 'Completa el Formulario',
      descripcion: 'Llena todos los datos requeridos con tu información personal y de negocio',
      icono: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
        </svg>
      )
    },
    {
      numero: '03',
      titulo: 'Elige Cómo Enviar',
      descripcion: 'Selecciona si quieres enviar tu solicitud por WhatsApp y/o al panel administrativo',
      icono: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          <path d="M8 10h.01"></path>
          <path d="M12 10h.01"></path>
          <path d="M16 10h.01"></path>
        </svg>
      )
    },
    {
      numero: '04',
      titulo: 'Espera Nuestra Respuesta',
      descripcion: 'Nos contactaremos contigo en 24-48 horas para confirmar tu solicitud',
      icono: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
        </svg>
      )
    },
    {
      numero: '05',
      titulo: 'Accede a Promociones',
      descripcion: 'Disfruta de precios especiales y promociones exclusivas para distribuidores',
      icono: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          <path d="M12 5v7"></path>
          <path d="M15 8l-3 3-3-3"></path>
        </svg>
      )
    }
  ];

  return (
    <section id="familia" style={{
      backgroundColor: '#000',
      padding: '80px 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" 
        rel="stylesheet"
      />

      <style>{`
        .step-timeline {
          transition: all 0.3s ease;
        }

        .step-timeline:hover {
          transform: translateX(10px);
        }

        .step-number-big {
          transition: all 0.3s ease;
        }

        .step-timeline:hover .step-number-big {
          color: #dc2626 !important;
        }

        .image-showcase {
          transition: all 0.4s ease;
        }

        .image-showcase:hover {
          transform: scale(1.02);
        }

        @media (max-width: 991px) {
          .steps-wrapper {
            margin-top: 40px;
          }
        }
      `}</style>

      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 50% 50%, rgba(220, 38, 38, 0.08) 0%, transparent 60%)',
        pointerEvents: 'none'
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div className="text-center mb-5">
          <p style={{
            fontSize: '0.95rem',
            color: '#dc2626',
            fontWeight: '600',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '15px'
          }}>
            Únete a nosotros
          </p>
          <h2 style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '20px',
            letterSpacing: '1px'
          }}>
            Sé parte de la familia <span style={{ color: '#dc2626' }}>The Barber</span>
          </h2>
          <p style={{
            fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
            color: '#d1d5db',
            lineHeight: '1.8',
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            Lleva nuestra marca a tu negocio y ofrece productos premium para hombres. Conviértete en distribuidor oficial. Como unirte? 5 pasos simples para convertirte en distribuidor:
          </p>
        </div>

        {/* Main Content: Image + Steps */}
        <div className="row g-5 align-items-center mb-5">
          {/* Imagen Izquierda */}
          <div className="col-12 col-lg-6">
            <div className="image-showcase" style={{
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(220, 38, 38, 0.3)',
              border: '3px solid rgba(220, 38, 38, 0.2)',
              position: 'relative'
            }}>
              <img
                src="https://i.ibb.co/yBh315PV/unnamed.jpg"
                alt="Sé parte de la familia"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block'
                }}
              />
            </div>
          </div>

          {/* Steps Derecha */}
          <div className="col-12 col-lg-6 steps-wrapper">
            {/* Timeline vertical de pasos */}
            <div style={{ position: 'relative' }}>
              {/* Línea vertical continua */}
              <div style={{
                position: 'absolute',
                left: '30px',
                top: '40px',
                bottom: '40px',
                width: '2px',
                background: 'linear-gradient(180deg, #dc2626 0%, rgba(220, 38, 38, 0.3) 100%)'
              }}></div>

              {pasos.map((paso, index) => (
                <div key={index} className="step-timeline" style={{
                  marginBottom: index < pasos.length - 1 ? '32px' : '0',
                  paddingLeft: '90px',
                  position: 'relative'
                }}>
                  {/* Círculo con número */}
                  <div style={{
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                    border: '3px solid rgba(220, 38, 38, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 20px rgba(220, 38, 38, 0.4)',
                    zIndex: 2
                  }}>
                    <span style={{
                      color: 'white',
                      fontSize: '1.4rem',
                      fontWeight: '800'
                    }}>
                      {paso.numero}
                    </span>
                  </div>

                  {/* Contenido */}
                  <div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '8px'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'rgba(220, 38, 38, 0.1)',
                        border: '2px solid rgba(220, 38, 38, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#dc2626'
                      }}>
                        {paso.icono}
                      </div>
                      <h4 style={{
                        color: 'white',
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        margin: 0,
                        letterSpacing: '0.3px'
                      }}>
                        {paso.titulo}
                      </h4>
                    </div>
                    <p style={{
                      color: '#9ca3af',
                      fontSize: '0.95rem',
                      lineHeight: '1.6',
                      margin: 0,
                      paddingLeft: '52px'
                    }}>
                      {paso.descripcion}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Promociones Especiales */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.08) 0%, rgba(0, 0, 0, 0.4) 100%)',
          border: '2px solid rgba(220, 38, 38, 0.25)',
          borderRadius: '24px',
          padding: '50px 40px',
          marginTop: '80px',
          marginBottom: '50px'
        }}>
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-6">
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                marginBottom: '25px'
              }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  background: '#dc2626',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 20px rgba(220, 38, 38, 0.4)'
                }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 style={{
                  color: 'white',
                  fontSize: 'clamp(1.6rem, 3vw, 2rem)',
                  fontWeight: '800',
                  margin: 0
                }}>
                  Beneficios <span style={{ color: '#dc2626' }}>Exclusivos</span>
                </h3>
              </div>
              <p style={{
                color: '#d1d5db',
                fontSize: '1.1rem',
                lineHeight: '1.7',
                marginBottom: '25px'
              }}>
                Como distribuidor autorizado tendrás acceso a:
              </p>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}>
                {[
                  'Descuentos especiales por volumen',
                  'Precios preferenciales para mayoristas',
                  'Promociones mensuales exclusivas',
                  'Material publicitario gratuito',
                  'Soporte y asesoría personalizada'
                ].map((item, i) => (
                  <li key={i} style={{
                    color: '#9ca3af',
                    fontSize: '1rem',
                    marginBottom: '14px',
                    paddingLeft: '32px',
                    position: 'relative',
                    lineHeight: '1.5'
                  }}>
                    <span style={{
                      position: 'absolute',
                      left: 0,
                      color: '#dc2626',
                      fontWeight: 'bold',
                      fontSize: '1.3rem'
                    }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-12 col-lg-6">
              <div style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 15px 50px rgba(220, 38, 38, 0.25)',
                border: '2px solid rgba(220, 38, 38, 0.2)'
              }}>
                <img
                  src="https://i.ibb.co/tTQFy77f/Whats-App-Image-2025-10-17-at-6-28-55-PM.jpg"
                  alt="Promociones para distribuidores"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Combo Especial Nuevos Distribuidores */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.12) 0%, rgba(0, 0, 0, 0.5) 100%)',
          border: '3px solid #dc2626',
          borderRadius: '24px',
          padding: '50px 40px',
          marginBottom: '60px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Badge "NUEVO" */}
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: '#dc2626',
            color: 'white',
            padding: '8px 20px',
            borderRadius: '50px',
            fontWeight: '800',
            fontSize: '0.85rem',
            letterSpacing: '1px',
            boxShadow: '0 4px 20px rgba(220, 38, 38, 0.6)',
            zIndex: 2
          }}>
            🎁 NUEVO
          </div>

          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-6 order-lg-2">
              <div style={{
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(220, 38, 38, 0.4)',
                border: '3px solid rgba(220, 38, 38, 0.3)',
                transform: 'rotate(-2deg)',
                transition: 'all 0.4s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'rotate(-2deg) scale(1)';
              }}>
                <img
                  src="https://i.ibb.co/TMqcPzHc/Whats-App-Image-2025-10-20-at-12-11-47-PM.jpg"
                  alt="Combo especial nuevos distribuidores"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </div>
            </div>

            <div className="col-12 col-lg-6 order-lg-1">
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                marginBottom: '25px'
              }}>
                <div style={{
                  width: '55px',
                  height: '55px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 25px rgba(220, 38, 38, 0.5)'
                }}>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                </div>
                <h3 style={{
                  color: 'white',
                  fontSize: 'clamp(1.8rem, 3.5vw, 2.3rem)',
                  fontWeight: '800',
                  margin: 0,
                  lineHeight: '1.2'
                }}>
                  Combo Especial <span style={{ color: '#dc2626' }}>Nuevos Distribuidores</span>
                </h3>
              </div>

              <div style={{
                background: 'rgba(220, 38, 38, 0.1)',
                border: '2px solid rgba(220, 38, 38, 0.3)',
                borderRadius: '16px',
                padding: '25px',
                marginBottom: '25px'
              }}>
                <p style={{
                  color: '#f87171',
                  fontSize: '0.9rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  marginBottom: '15px'
                }}>
                  🔥 Oferta Exclusiva
                </p>
                <h4 style={{
                  color: 'white',
                  fontSize: '1.4rem',
                  fontWeight: '700',
                  marginBottom: '20px'
                }}>
                  El combo incluye:
                </h4>
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0
                }}>
                  {[
                    { qty: '6', item: 'Ceras Tradicionales Premium' },
                    { qty: '3', item: 'Minoxidil para Crecimiento' },
                    { qty: '1', item: 'After Shave Refrescante' },
                    { qty: '1', item: 'Shaving Cream Professional' }
                  ].map((product, i) => (
                    <li key={i} style={{
                      color: '#e5e7eb',
                      fontSize: '1.05rem',
                      marginBottom: '12px',
                      paddingLeft: '35px',
                      position: 'relative',
                      fontWeight: '500'
                    }}>
                      <span style={{
                        position: 'absolute',
                        left: 0,
                        color: '#dc2626',
                        fontWeight: '800',
                        fontSize: '1.1rem',
                        background: 'rgba(220, 38, 38, 0.2)',
                        padding: '2px 8px',
                        borderRadius: '6px'
                      }}>{product.qty}x</span>
                      {product.item}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{
                background: 'rgba(0, 0, 0, 0.4)',
                border: '2px solid rgba(220, 38, 38, 0.4)',
                borderRadius: '12px',
                padding: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '15px'
              }}>
                <div style={{
                  fontSize: '2rem'
                }}>⚠️</div>
                <p style={{
                  color: '#d1d5db',
                  fontSize: '0.95rem',
                  margin: 0,
                  lineHeight: '1.5',
                  fontWeight: '500'
                }}>
                  <strong style={{ color: '#dc2626' }}>Importante:</strong> Este combo especial está disponible únicamente para <strong style={{ color: 'white' }}>nuevos distribuidores</strong> como parte de tu kit de inicio.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a href="/distribuidores" style={{ textDecoration: 'none' }}>
          <button
            className="btn btn-lg"
            style={{
              backgroundColor: '#dc2626',
              color: 'white',
              fontWeight: '700',
              padding: '18px 50px',
              fontSize: '1.2rem',
              border: '2px solid #dc2626',
              transition: 'all 0.3s',
              borderRadius: '14px',
              boxShadow: '0 6px 30px rgba(220, 38, 38, 0.4)',
              textTransform: 'uppercase',
              letterSpacing: '1.2px'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#dc2626';
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 10px 50px rgba(220, 38, 38, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#dc2626';
              e.target.style.color = 'white';
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 6px 30px rgba(220, 38, 38, 0.4)';
            }}
          >
            Quiero ser distribuidor
          </button>
          </a>
          <p style={{
            color: '#9ca3af',
            fontSize: '0.9rem',
            marginTop: '20px',
            fontWeight: '500'
          }}>
            <img 
              src="https://i.ibb.co/9mvH15VT/5968841.png" 
              alt="WhatsApp icon" 
              style={{ width: '20px', height: '20px', objectFit: 'contain' }} 
            /> 
            &nbsp; Elige enviar tu solicitud por WhatsApp o al panel administrativo
          </p>
        </div>
      </div>
    </section>
  );
};

export default Familia;