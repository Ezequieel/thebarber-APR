import React from 'react';

const Testimonios = () => {
  const testimonios = [
    {
      titulo: "Encantado con las Ceras Naturales",
      texto: "Llevo meses usando estas ceras naturales y estoy encantado. Me ayudan a mantener mi peinado todo el día sin dejar residuos ni sensación grasosa. Además, el aroma es increíble y se siente muy fresco. Definitivamente, las recomiendo para quienes buscan una opción saludable y efectiva.",
      nombre: "...",
      rol: "Cliente Satisfecho"
    },
    {
      titulo: "La Mejor Opción para mi Cabello",
      texto: "Siempre había tenido problemas para encontrar una cera que no dañara mi cabello, pero desde que probé estas, noté la diferencia. Son fáciles de aplicar, no resecan y me encanta la fijación que ofrecen sin ser pegajosas. ¡Mis amigas ya las quieren probar!",
      nombre: "...",
      rol: "Cliente Regular"
    },
    {
      titulo: "Recomendación de Barbero",
      texto: "Como barbero, recomiendo estas ceras a mis clientes porque ofrecen una fijación perfecta y son naturales. Lo mejor es que funcionan para cualquier tipo de cabello y se retiran fácilmente con agua. ¡Son el complemento ideal para cualquier estilo!",
      nombre: "...",
      rol: "Barbero Profesional"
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
        background: 'radial-gradient(circle at 30% 50%, rgba(220, 38, 38, 0.06) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(220, 38, 38, 0.06) 0%, transparent 50%)',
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
            Lo que dicen nuestros clientes
          </p>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '800',
            color: 'white',
            marginBottom: '20px',
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            <span style={{ color: '#dc2626' }}>Testimonios</span> Reales
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#9ca3af',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: '1.8'
          }}>
            La satisfacción de nuestros clientes es nuestra mejor carta de presentación
          </p>
        </div>
        <div className="row g-4">
          {testimonios.map((testimonio, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <div
                className="card h-100"
                style={{
                  backgroundColor: '#18181b',
                  border: '1px solid #27272a',
                  borderRadius: '20px',
                  padding: '35px 30px',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.borderColor = '#dc2626';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(220, 38, 38, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#27272a';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '60px',
                  height: '4px',
                  background: 'linear-gradient(90deg, #dc2626, transparent)',
                  borderRadius: '0 0 20px 0'
                }}></div>
                <div style={{
                  color: '#dc2626',
                  fontSize: '3rem',
                  lineHeight: '1',
                  marginBottom: '20px',
                  opacity: '0.3'
                }}>
                  "
                </div>
                <div style={{
                  marginBottom: '20px',
                  display: 'flex',
                  gap: '5px'
                }}>
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#dc2626">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <h3 style={{
                  fontSize: '1.35rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '15px',
                  lineHeight: '1.3'
                }}>
                  {testimonio.titulo}
                </h3>
                <p style={{
                  color: '#d1d5db',
                  fontSize: '1rem',
                  lineHeight: '1.7',
                  marginBottom: '25px'
                }}>
                  {testimonio.texto}
                </p>
                <div style={{
                  borderTop: '1px solid #27272a',
                  paddingTop: '20px',
                  marginTop: 'auto'
                }}>
                  <p style={{
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    marginBottom: '5px'
                  }}>
                    {testimonio.nombre}
                  </p>
                  <p style={{
                    color: '#dc2626',
                    fontSize: '0.9rem',
                    margin: 0,
                    fontWeight: '500'
                  }}>
                    {testimonio.rol}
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

export default Testimonios;