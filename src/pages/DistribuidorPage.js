import React, { useState } from 'react';
import Navbar from './components/Navbar';
import { db } from '../firebaseConfig'; 
import { collection, addDoc } from 'firebase/firestore';
import WhatsAppButton from './components/WhatsAppButton';

const DistribuidorPage = () => {
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    correo: '',
    dui: '',
    telefono: '',
    tipoCliente: '',
    departamento: '',
    direccion: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [enviarWhatsApp, setEnviarWhatsApp] = useState(true); 

  const departamentos = [
    'Ahuachapán', 'Cabañas', 'Chalatenango', 'Cuscatlán',
    'La Libertad', 'La Paz', 'La Unión', 'Morazán', 'San Miguel',
    'San Salvador', 'San Vicente', 'Santa Ana', 'Sonsonate', 'Usulután'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombreCompleto.trim()) newErrors.nombreCompleto = 'El nombre completo es requerido';
    if (!formData.correo.trim()) newErrors.correo = 'El correo es requerido';
    else if (!/\S+@\S+\.\S+/.test(formData.correo)) newErrors.correo = 'El correo no es válido';
    if (!formData.dui.trim()) newErrors.dui = 'El DUI es requerido';
    else if (!/^\d{8}-\d{1}$/.test(formData.dui)) newErrors.dui = 'Formato: 12345678-9';
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es requerido';
    else if (!/^\d{4}-\d{4}$/.test(formData.telefono)) newErrors.telefono = 'Formato: 1234-5678';
    if (!formData.tipoCliente) newErrors.tipoCliente = 'Selecciona el tipo de cliente';
    if (!formData.departamento) newErrors.departamento = 'Selecciona un departamento';
    if (!formData.direccion.trim()) newErrors.direccion = 'La dirección es requerida';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'solicitudesDistribuidor'), {
        ...formData,
        estado: 'pendiente',
        fechaSolicitud: new Date().toISOString()
      });

      if (enviarWhatsApp) {
        const numeroWhatsApp = "79973272";
        const mensaje = `Nueva solicitud de distribuidor:

 Nombre: ${formData.nombreCompleto}
 Correo: ${formData.correo}
 DUI: ${formData.dui}
 Teléfono: ${formData.telefono}
 Tipo de Cliente: ${formData.tipoCliente}
 Departamento: ${formData.departamento}
 Dirección: ${formData.direccion}`;

        const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank');
      }

      // Resetear formulario
      setSubmitSuccess(true);
      setFormData({
        nombreCompleto: '',
        correo: '',
        dui: '',
        telefono: '',
        tipoCliente: '',
        departamento: '',
        direccion: ''
      });

      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error('Error al enviar solicitud:', error);
      alert('Hubo un error al enviar tu solicitud. Inténtalo más tarde.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh' }}>
      <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap" rel="stylesheet" />

      <style>{`
        body { font-family: 'Poppins', sans-serif; }
        .form-control-custom {
          background: #18181b; 
          border: 2px solid #27272a; 
          border-radius: 12px;
          padding: 14px 18px; 
          color: white; 
          font-size: 1rem; 
          width: 100%;
          transition: all 0.3s ease;
        }
        .form-control-custom:focus {
          border-color: #dc2626; 
          box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.1); 
          outline: none;
        }
        .form-control-custom::placeholder {
          color: #6b7280;
        }
        .form-label-custom { 
          color: #d1d5db; 
          font-weight: 600; 
          margin-bottom: 8px; 
          display: block; 
        }
        .error-message { 
          color: #ef4444; 
          font-size: 0.85rem; 
          margin-top: 6px; 
        }
        .submit-btn {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          border: none; 
          border-radius: 12px; 
          padding: 16px 40px;
          color: white; 
          font-weight: 700; 
          font-size: 1.1rem;
          width: 100%; 
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(220, 38, 38, 0.4);
          cursor: pointer;
        }
        .submit-btn:hover:not(:disabled) { 
          transform: translateY(-2px); 
          box-shadow: 0 6px 25px rgba(220, 38, 38, 0.6);
        }
        .submit-btn:disabled { 
          opacity: 0.6; 
          cursor: not-allowed; 
        }
        
        select.form-control-custom {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23dc2626' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 15px center;
          padding-right: 40px;
        }
        
        select.form-control-custom option {
          background: #18181b;
          color: white;
        }
        
        @keyframes scaleIn {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        /* Checkbox personalizado */
        .checkbox-container {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 18px;
          background: #18181b;
          border: 2px solid #27272a;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .checkbox-container:hover {
          border-color: #dc2626;
          background: rgba(220, 38, 38, 0.05);
        }
        
        .checkbox-container input[type="checkbox"] {
          width: 24px;
          height: 24px;
          cursor: pointer;
          accent-color: #dc2626;
        }
        
        .checkbox-label {
          color: #d1d5db;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          flex: 1;
        }
        
        .whatsapp-icon {
          font-size: 1.5rem;
        }

        .whatsapp-icon {
             width: 28px;
             height: 28px;
             vertical-align: middle;
             margin-right: 8px;
              object-fit: contain;
              }
      `}</style>

      <Navbar />

      {/* Header */}
      <section style={{ 
        padding: '180px 0 60px', 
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
            Únete a la familia
          </p>
          <h1 style={{ 
            color: 'white', 
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            marginBottom: '25px',
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            Conviértete en <span style={{ color: '#dc2626' }}>Distribuidor</span>
          </h1>
          <p style={{ 
            color: '#d1d5db', 
            maxWidth: '700px', 
            margin: '0 auto',
            fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
            lineHeight: '1.8'
          }}>
            Llena el formulario y forma parte de nuestra red de distribuidores. Te contactaremos pronto para brindarte todos los detalles.
          </p>
        </div>
      </section>

      {/* Formulario */}
      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8 col-xl-7">
              <div style={{
                background: '#0a0a0a',
                border: '2px solid #27272a',
                borderRadius: '25px',
                padding: '50px',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)'
              }}>
                {submitSuccess ? (
                  <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <div style={{
                      width: '80px', 
                      height: '80px', 
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      margin: '0 auto 30px', 
                      display: 'flex',
                      alignItems: 'center', 
                      justifyContent: 'center',
                      animation: 'scaleIn 0.5s ease-out'
                    }}>
                      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <h2 style={{ 
                      color: 'white',
                      fontSize: '2rem',
                      fontWeight: '700',
                      marginBottom: '15px'
                    }}>
                      ¡Solicitud Enviada!
                    </h2>
                    <p style={{ 
                      color: '#9ca3af',
                      fontSize: '1.1rem',
                      lineHeight: '1.6'
                    }}>
                      Gracias por tu interés en ser parte de nuestra familia. Te contactaremos pronto a través de los medios proporcionados.
                    </p>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4">
                      <label className="form-label-custom">Nombre Completo *</label>
                      <input
                        type="text"
                        name="nombreCompleto"
                        className="form-control-custom"
                        placeholder="Ej: Juan Pérez García"
                        value={formData.nombreCompleto}
                        onChange={handleChange}
                      />
                      {errors.nombreCompleto && <div className="error-message">⚠ {errors.nombreCompleto}</div>}
                    </div>

                    <div className="mb-4">
                      <label className="form-label-custom">Correo Electrónico *</label>
                      <input
                        type="email"
                        name="correo"
                        className="form-control-custom"
                        placeholder="ejemplo@correo.com"
                        value={formData.correo}
                        onChange={handleChange}
                      />
                      {errors.correo && <div className="error-message">⚠ {errors.correo}</div>}
                    </div>

                    <div className="row mb-4">
                      <div className="col-md-6 mb-4 mb-md-0">
                        <label className="form-label-custom">DUI *</label>
                        <input
                          type="text"
                          name="dui"
                          className="form-control-custom"
                          placeholder="12345678-9"
                          value={formData.dui}
                          onChange={handleChange}
                          maxLength={10}
                        />
                        {errors.dui && <div className="error-message">⚠ {errors.dui}</div>}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label-custom">Teléfono *</label>
                        <input
                          type="text"
                          name="telefono"
                          className="form-control-custom"
                          placeholder="7777-8888"
                          value={formData.telefono}
                          onChange={handleChange}
                          maxLength={9}
                        />
                        {errors.telefono && <div className="error-message">⚠ {errors.telefono}</div>}
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label-custom">Tipo de Cliente *</label>
                      <select
                        name="tipoCliente"
                        className="form-control-custom"
                        value={formData.tipoCliente}
                        onChange={handleChange}
                      >
                        <option value="">Selecciona una opción</option>
                        <option value="mayorista">Mayorista</option>
                        <option value="minorista">Minorista</option>
                      </select>
                      {errors.tipoCliente && <div className="error-message">⚠ {errors.tipoCliente}</div>}
                    </div>

                    <div className="mb-4">
                      <label className="form-label-custom">Departamento *</label>
                      <select
                        name="departamento"
                        className="form-control-custom"
                        value={formData.departamento}
                        onChange={handleChange}
                      >
                        <option value="">Selecciona un departamento</option>
                        {departamentos.map(dep => <option key={dep} value={dep}>{dep}</option>)}
                      </select>
                      {errors.departamento && <div className="error-message">⚠ {errors.departamento}</div>}
                    </div>

                    <div className="mb-4">
                      <label className="form-label-custom">Dirección Completa *</label>
                      <textarea
                        name="direccion"
                        className="form-control-custom"
                        rows="3"
                        placeholder="Ingresa tu dirección completa..."
                        value={formData.direccion}
                        onChange={handleChange}
                      ></textarea>
                      {errors.direccion && <div className="error-message">⚠ {errors.direccion}</div>}
                    </div>

                    {/* Opción de WhatsApp */}
                    <div className="mb-4">
                      <label 
                        className="checkbox-container"
                        style={{
                          borderColor: enviarWhatsApp ? '#dc2626' : '#27272a',
                          background: enviarWhatsApp ? 'rgba(220, 38, 38, 0.08)' : '#18181b'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={enviarWhatsApp}
                          onChange={(e) => setEnviarWhatsApp(e.target.checked)}
                        />
                        <span className="checkbox-label">
                          También enviar por WhatsApp para respuesta más rápida
                        </span>
                       <img
                           src="https://i.ibb.co/9mvH15VT/5968841.png"
                                 alt="WhatsApp"
                                  className="whatsapp-icon"
                                      />
                      </label>
                      <p style={{ 
                        color: '#6b7280', 
                        fontSize: '0.85rem', 
                        marginTop: '8px',
                        marginLeft: '4px'
                      }}>
                        {enviarWhatsApp 
                          ? '✓ Tu solicitud se enviará al panel y abrirá WhatsApp automáticamente' 
                          : 'Tu solicitud solo se enviará al panel de administración'}
                      </p>
                    </div>

                    <button 
                      type="button"
                      className="submit-btn" 
                      disabled={isSubmitting}
                      onClick={handleSubmit}
                    >
                      {isSubmitting ? (
                        <>
                          <span style={{ marginRight: '10px' }}>⏳</span>
                          Enviando...
                        </>
                      ) : (
                        <>
                          <span style={{ marginRight: '10px' }}></span>
                          Enviar Solicitud
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
       <WhatsAppButton /> 
    </div>
  );
};

export default DistribuidorPage;