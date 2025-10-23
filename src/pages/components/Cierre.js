import React from 'react';

const Cierre = () => {
  return (
    <section style={{ backgroundColor: '#000', padding: '80px 0' }}>
      <div className="container">
        <div className="row align-items-center justify-content-center g-5">
          <div className="col-12 col-md-6">
            <h2 style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 'bold',
              color: 'white',
              lineHeight: '1.2',
              marginBottom: '30px'
            }}>
              No vendes producto, <br />
              <span style={{ color: '#dc2626' }}>creas estilo.</span>
            </h2>
            <p style={{
              fontSize: 'clamp(1rem, 1.8vw, 1.3rem)',
              color: '#d1d5db',
              lineHeight: '1.6',
              marginBottom: '20px'
            }}>
              ¿Quieres iniciar en el mundo de la barbería o hacer crecer tu negocio?
            </p>
            <p style={{
              fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
              color: '#9ca3af',
              lineHeight: '1.7',
              marginBottom: '0'
            }}>
              Distribuye productos pensados para el hombre moderno: prácticos, masculinos y con personalidad. Nuestra línea pensada exclusivamente para hombres, tienes respaldo, imagen potente y productos que marcan la diferencia.
            </p>
          </div>
          <div className="col-12 col-md-6 text-center">
            <img
              src="https://i.ibb.co/LddrBD3Y/New-Logo-Barber-limpio2-1.png"
              alt="The Barber Logo"
              style={{ maxWidth: '300px', width: '100%', height: 'auto' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cierre;