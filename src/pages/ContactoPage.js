import React from 'react';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';

const ContactoPage = () => {
  const contactInfo = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      ),
      title: 'Dirección',
      info: 'Calle paralela a Boulevard los Proceres, edificio Farmacia San Nicolas, Antiguo Cuscatlán Colonia la Luz, Autopista Sur 3A',
      link: 'https://maps.google.com/?q=Jotaele+Creativo+San+Salvador'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
      ),
      title: 'Teléfono',
      info: '+503 7997-3272',
      link: 'tel:+50379973272'
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
      ),
      title: 'Correo',
      info: 'info@thebarbersv.com',
      link: 'mailto:info@thebarbersv.com'
    }
  ];

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh' }}>
      <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap" rel="stylesheet" />

      <style>{`
        body { font-family: 'Poppins', sans-serif; }
        
        .contact-card {
          transition: all 0.3s ease;
        }
        
        .contact-card:hover {
          transform: translateY(-8px);
        }
        
        .map-container {
          transition: all 0.3s ease;
        }
        
        .map-container:hover {
          box-shadow: 0 25px 70px rgba(220, 38, 38, 0.4);
        }
      `}</style>

      <Navbar />

      {/* Header */}
      <section style={{ 
        padding: '180px 0 80px', 
        textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(220, 38, 38, 0.1) 0%, transparent 100%)',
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
          <p style={{
            fontSize: '1rem',
            color: '#dc2626',
            fontWeight: '600',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '20px'
          }}>
            Contáctanos
          </p>
          <h1 style={{ 
            color: 'white', 
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            marginBottom: '25px',
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            Déjanos tus <span style={{ color: '#dc2626' }}>Dudas</span>
          </h1>
          <p style={{ 
            color: '#d1d5db', 
            maxWidth: '700px', 
            margin: '0 auto',
            fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
            lineHeight: '1.8'
          }}>
            Estamos aquí para ayudarte. Comunícate con nosotros a través de cualquiera de estos medios.
          </p>
        </div>
      </section>

      {/* Tarjetas de Contacto */}
      <section style={{ padding: '0 0 80px' }}>
        <div className="container">
          <div className="row g-4">
            {contactInfo.map((item, index) => (
              <div key={index} className="col-12 col-md-4">
                <a 
                  href={item.link}
                  target={item.title === 'Dirección' ? '_blank' : '_self'}
                  rel={item.title === 'Dirección' ? 'noopener noreferrer' : ''}
                  style={{ textDecoration: 'none' }}
                >
                  <div className="contact-card" style={{
                    background: 'linear-gradient(135deg, #18181b 0%, #0a0a0a 100%)',
                    border: '2px solid #27272a',
                    borderRadius: '24px',
                    padding: '40px 30px',
                    textAlign: 'center',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    {/* Decoración de fondo */}
                    <div style={{
                      position: 'absolute',
                      top: '-50px',
                      right: '-50px',
                      width: '150px',
                      height: '150px',
                      background: 'radial-gradient(circle, rgba(220, 38, 38, 0.1) 0%, transparent 70%)',
                      borderRadius: '50%'
                    }}></div>

                    {/* Icono */}
                    <div style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '20px',
                      background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 25px',
                      color: 'white',
                      boxShadow: '0 8px 30px rgba(220, 38, 38, 0.4)',
                      position: 'relative'
                    }}>
                      {item.icon}
                    </div>

                    {/* Título */}
                    <h3 style={{
                      color: 'white',
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      marginBottom: '15px',
                      position: 'relative'
                    }}>
                      {item.title}
                    </h3>

                    {/* Información */}
                    <p style={{
                      color: '#9ca3af',
                      fontSize: '1rem',
                      lineHeight: '1.7',
                      margin: 0,
                      position: 'relative'
                    }}>
                      {item.info}
                    </p>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section style={{ padding: '0 0 100px' }}>
        <div className="container">
          <div style={{
            textAlign: 'center',
            marginBottom: '50px'
          }}>
            <h2 style={{
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: '800',
              color: 'white',
              marginBottom: '15px'
            }}>
              Nuestra <span style={{ color: '#dc2626' }}>Ubicación</span>
            </h2>
            <p style={{
              color: '#9ca3af',
              fontSize: '1.1rem'
            }}>
              Visítanos en nuestro lugar
            </p>
          </div>

          <div className="map-container" style={{
            borderRadius: '24px',
            overflow: 'hidden',
            border: '3px solid rgba(220, 38, 38, 0.3)',
            boxShadow: '0 15px 50px rgba(0, 0, 0, 0.6)',
            height: '500px'
          }}>
            <iframe
              src="https://www.google.com/maps?q=Jotaele+Creativo,+MQMH+RFJ,+Paralela+Blvr.+Los+Próceres-Oeste,+San+Salvador&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación The Barber SV"
            ></iframe>
          </div>

          {/* Botón Ver en Google Maps */}
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <a
              href="https://www.google.com/maps/search/?api=1&query=MQMH+RFJ+Paralela+Blvr.+Los+Próceres-Oeste+San+Salvador"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <button style={{
                background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
                border: 'none',
                borderRadius: '14px',
                padding: '16px 40px',
                color: 'white',
                fontWeight: '700',
                fontSize: '1.1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 6px 30px rgba(220, 38, 38, 0.4)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 10px 40px rgba(220, 38, 38, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 6px 30px rgba(220, 38, 38, 0.4)';
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Ver en Google Maps
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(0, 0, 0, 0.5) 100%)',
        padding: '80px 0',
        borderTop: '1px solid #27272a'
      }}>
        <div className="container text-center">
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: '800',
            color: 'white',
            marginBottom: '20px'
          }}>
            ¿Listo para <span style={{ color: '#dc2626' }}>Contactarnos?</span>
          </h2>
          <p style={{
            color: '#9ca3af',
            fontSize: '1.2rem',
            marginBottom: '40px',
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}>
            Estamos disponibles para resolver todas tus dudas y ayudarte con lo que necesites.
          </p>
          
          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <a href="tel:+50379973272" style={{ textDecoration: 'none' }}>
              <button style={{
                background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
                border: 'none',
                borderRadius: '14px',
                padding: '16px 35px',
                color: 'white',
                fontWeight: '700',
                fontSize: '1.05rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 6px 30px rgba(220, 38, 38, 0.4)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 10px 40px rgba(220, 38, 38, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 6px 30px rgba(220, 38, 38, 0.4)';
              }}>
                📞 Llamar Ahora
              </button>
            </a>

            <a href="mailto:info@thebarbersv.com" style={{ textDecoration: 'none' }}>
              <button style={{
                background: 'transparent',
                border: '2px solid #dc2626',
                borderRadius: '14px',
                padding: '16px 35px',
                color: '#dc2626',
                fontWeight: '700',
                fontSize: '1.05rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#dc2626';
                e.target.style.color = 'white';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = '#dc2626';
                e.target.style.transform = 'translateY(0)';
              }}>
                ✉️ Enviar Correo
              </button>
            </a>
          </div>
        </div>
      </section>
      <WhatsAppButton /> 
    </div>
  );
};

export default ContactoPage;