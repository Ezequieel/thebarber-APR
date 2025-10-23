import React, { useState, useEffect } from 'react';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { getAuth, signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const AdminDistribuidorPage = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [filtro, setFiltro] = useState('todas');
  const [solicitudSeleccionada, setSolicitudSeleccionada] = useState(null);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const auth = getAuth();
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  useEffect(() => {
    cargarSolicitudes();
  }, []);

  const cargarSolicitudes = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'solicitudesDistribuidor'));
      const solicitudesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setSolicitudes(solicitudesData.sort((a, b) => new Date(b.fechaSolicitud) - new Date(a.fechaSolicitud)));
    } catch (error) {
      console.error('Error al cargar solicitudes:', error);
    }
  };

  const cambiarEstado = async (id, nuevoEstado) => {
    try {
      const solicitudRef = doc(db, 'solicitudesDistribuidor', id);
      await updateDoc(solicitudRef, {
        estado: nuevoEstado,
        fechaRevision: new Date().toISOString()
      });

      setSolicitudes(prev =>
        prev.map(sol =>
          sol.id === id ? { ...sol, estado: nuevoEstado, fechaRevision: new Date().toISOString() } : sol
        )
      );
      setSolicitudSeleccionada(null);
    } catch (error) {
      console.error('Error al cambiar estado:', error);
    }
  };

  const eliminarSolicitud = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta solicitud?')) {
      try {
        await deleteDoc(doc(db, 'solicitudesDistribuidor', id));
        setSolicitudes(prev => prev.filter(sol => sol.id !== id));
        setSolicitudSeleccionada(null);
      } catch (error) {
        console.error('Error al eliminar solicitud:', error);
      }
    }
  };

  const solicitudesFiltradas = solicitudes.filter(sol => {
    if (filtro === 'todas') return true;
    return sol.estado === filtro;
  });

  const contadores = {
    total: solicitudes.length,
    pendientes: solicitudes.filter(s => s.estado === 'pendiente').length,
    aprobadas: solicitudes.filter(s => s.estado === 'aprobada').length,
    rechazadas: solicitudes.filter(s => s.estado === 'rechazada').length
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleString('es-SV', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh' }}>
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" 
        rel="stylesheet"
      />
      <link 
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" 
        rel="stylesheet"
      />

      <style>{`
        * { box-sizing: border-box; }
        body { font-family: 'Poppins', sans-serif; background: #0a0a0a; margin: 0; }
        
        /* Scrollbar personalizado */
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #18181b; }
        ::-webkit-scrollbar-thumb { background: #27272a; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #dc2626; }
        
        /* Animaciones */
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(220, 38, 38, 0.3); } 50% { box-shadow: 0 0 40px rgba(220, 38, 38, 0.6); } }
        
        .fade-in { animation: fadeIn 0.5s ease-out; }
        .slide-in { animation: slideIn 0.4s ease-out; }
        
        /* Tarjetas de estadísticas */
        .stat-card {
          background: linear-gradient(135deg, #18181b 0%, #0f0f10 100%);
          border: 2px solid #27272a;
          border-radius: 20px;
          padding: 30px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        
        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(220, 38, 38, 0.1), transparent);
          transition: left 0.5s;
        }
        
        .stat-card:hover::before { left: 100%; }
        
        .stat-card:hover {
          border-color: #dc2626;
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(220, 38, 38, 0.25);
        }
        
        .stat-card.active {
          border-color: #dc2626;
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.15), rgba(185, 28, 28, 0.1));
          animation: glow 2s infinite;
        }
        
        /* Tarjetas de solicitudes */
        .solicitud-card {
          background: #18181b;
          border: 2px solid #27272a;
          border-left: 4px solid #27272a;
          border-radius: 15px;
          padding: 20px;
          margin-bottom: 12px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
        }
        
        .solicitud-card:hover {
          border-left-color: #dc2626;
          border-color: #3f3f46;
          transform: translateX(8px);
          box-shadow: -5px 5px 20px rgba(220, 38, 38, 0.2);
        }
        
        .solicitud-card.selected {
          border-color: #dc2626;
          border-left-color: #dc2626;
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.08), transparent);
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.25);
        }
        
        /* Badges de estado */
        .badge-estado {
          padding: 8px 16px;
          border-radius: 25px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        
        .badge-pendiente {
          background: linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(251, 191, 36, 0.1));
          color: #fbbf24;
          border: 2px solid rgba(251, 191, 36, 0.4);
        }
        
        .badge-aprobada {
          background: linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(34, 197, 94, 0.1));
          color: #22c55e;
          border: 2px solid rgba(34, 197, 94, 0.4);
        }
        
        .badge-rechazada {
          background: linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(239, 68, 68, 0.1));
          color: #ef4444;
          border: 2px solid rgba(239, 68, 68, 0.4);
        }
        
        /* Botones de acción */
        .btn-action {
          padding: 14px 32px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          overflow: hidden;
        }
        
        .btn-action::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          transform: translate(-50%, -50%);
          transition: width 0.5s, height 0.5s;
        }
        
        .btn-action:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .btn-aprobar {
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: white;
          box-shadow: 0 4px 15px rgba(34, 197, 94, 0.3);
        }
        
        .btn-aprobar:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(34, 197, 94, 0.5);
        }
        
        .btn-rechazar {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
          box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
        }
        
        .btn-rechazar:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(239, 68, 68, 0.5);
        }
        
        .btn-eliminar {
          background: linear-gradient(135deg, #27272a, #18181b);
          color: #9ca3af;
          border: 2px solid #3f3f46;
        }
        
        .btn-eliminar:hover {
          background: linear-gradient(135deg, #3f3f46, #27272a);
          color: white;
          border-color: #52525b;
        }
        
        /* Panel de detalles */
        .detail-panel {
          background: linear-gradient(135deg, #18181b 0%, #0f0f10 100%);
          border: 2px solid #27272a;
          border-radius: 20px;
          padding: 40px;
        }
        
        .detail-row {
          display: flex;
          padding: 18px 0;
          border-bottom: 1px solid #27272a;
          transition: all 0.3s ease;
        }
        
        .detail-row:hover {
          background: rgba(220, 38, 38, 0.03);
          padding-left: 10px;
        }
        
        .detail-row:last-child { border-bottom: none; }
        
        .detail-label {
          font-weight: 700;
          color: #dc2626;
          min-width: 180px;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .detail-value {
          color: #e5e7eb;
          font-size: 1rem;
          font-weight: 500;
        }
        
        /* Lista de solicitudes */
        .solicitudes-list {
          background: linear-gradient(135deg, #18181b 0%, #0f0f10 100%);
          border: 2px solid #27272a;
          border-radius: 20px;
          padding: 30px;
          max-height: 750px;
          overflow-y: auto;
        }
        
        /* Header principal */
        .main-header {
          background: linear-gradient(180deg, rgba(220, 38, 38, 0.15) 0%, transparent 100%);
          border-bottom: 2px solid #27272a;
          padding: 60px 0 40px;
          position: relative;
          overflow: hidden;
        }
        
        .main-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #dc2626, transparent);
        }
      `}</style>

      {/* Header Principal */}
      <section className="main-header fade-in" style={{ paddingTop: '40px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '25px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
                <img 
                  src="https://i.ibb.co/93SQb4SY/Logo-Barber-Blanco.png" 
                  alt="The Barber" 
                  style={{ height: '50px', width: 'auto' }}
                />
                <div style={{ width: '2px', height: '40px', background: '#dc2626' }}></div>
                <h1 style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                  fontWeight: '900',
                  color: 'white',
                  margin: 0,
                  letterSpacing: '0.5px'
                }}>
                  Panel de <span style={{ 
                    background: 'linear-gradient(135deg, #dc2626, #ff6b6b)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>Administración</span>
                </h1>
              </div>
              <p style={{ color: '#9ca3af', fontSize: '1.05rem', margin: 0, fontWeight: '500', paddingLeft: '125px' }}>
                Gestión de solicitudes de distribuidores
              </p>
            </div>
            <button
              onClick={handleLogout}
              style={{
                padding: '12px 30px',
                background: 'linear-gradient(135deg, #27272a, #18181b)',
                border: '2px solid #3f3f46',
                borderRadius: '10px',
                color: '#e5e7eb',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.95rem'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
                e.target.style.background = 'linear-gradient(135deg, #dc2626, #b91c1c)';
                e.target.style.borderColor = '#dc2626';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.background = 'linear-gradient(135deg, #27272a, #18181b)';
                e.target.style.borderColor = '#3f3f46';
                e.target.style.color = '#e5e7eb';
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </section>

      {/* Estadísticas */}
      <section style={{ padding: '50px 0', backgroundColor: '#0a0a0a' }}>
        <div className="container">
          <div className="row g-4">
            {[
              {tipo: 'todas', icon: '', color: 'white', label: 'Total Solicitudes', valor: contadores.total},
              {tipo: 'pendiente', icon: '', color: '#fbbf24', label: 'Pendientes', valor: contadores.pendientes},
              {tipo: 'aprobada', icon: '', color: '#22c55e', label: 'Aprobadas', valor: contadores.aprobadas},
              {tipo: 'rechazada', icon: '', color: '#ef4444', label: 'Rechazadas', valor: contadores.rechazadas}
            ].map((stat, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-lg-3">
                <div 
                  className={`stat-card slide-in ${filtro===stat.tipo?'active':''}`} 
                  onClick={()=>setFiltro(stat.tipo)}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div style={{ 
                    fontSize: '2.5rem', 
                    marginBottom: '15px', 
                    color: stat.color,
                    fontWeight: '300'
                  }}>
                    {stat.icon}
                  </div>
                  <div style={{ 
                    fontSize: '2.5rem', 
                    fontWeight:'900', 
                    color: stat.color, 
                    marginBottom:'8px',
                    textShadow: `0 0 20px ${stat.color}40`
                  }}>
                    {stat.valor}
                  </div>
                  <div style={{ 
                    color:'#9ca3af', 
                    fontSize:'1rem', 
                    fontWeight:'700',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contenido Principal */}
      <section style={{ padding: '40px 0 100px', backgroundColor: '#0a0a0a' }}>
        <div className="container">
          <div className="row g-4">
            {/* Lista de Solicitudes */}
            <div className="col-12 col-lg-5">
              <div className="solicitudes-list fade-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                  <h3 style={{ 
                    color: 'white', 
                    fontSize: '1.6rem', 
                    margin: 0, 
                    fontWeight: '800',
                    letterSpacing: '0.5px'
                  }}>
                    Solicitudes
                  </h3>
                  <span style={{
                    background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
                    color: 'white',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '700'
                  }}>
                    {solicitudesFiltradas.length}
                  </span>
                </div>

                {solicitudesFiltradas.length === 0 ? (
                  <div style={{ 
                    textAlign: 'center', 
                    padding: '80px 20px', 
                    color: '#6b7280',
                    background: 'rgba(39, 39, 42, 0.3)',
                    borderRadius: '15px',
                    border: '2px dashed #27272a'
                  }}>
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ margin: '0 auto 25px', opacity: 0.5 }}>
                      <path d="M9 12h6"></path>
                      <path d="M12 9v6"></path>
                      <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                    </svg>
                    <p style={{ fontSize: '1.2rem', fontWeight: '600', margin: 0 }}>
                      No hay solicitudes disponibles
                    </p>
                    {filtro !== 'todas' && (
                      <p style={{ fontSize: '0.95rem', fontWeight: '400', marginTop: '10px', color: '#9ca3af' }}>
                        Estado: {filtro}
                      </p>
                    )}
                  </div>
                ) : (
                  solicitudesFiltradas.map((sol, idx) => (
                    <div 
                      key={sol.id} 
                      className={`solicitud-card ${solicitudSeleccionada?.id===sol.id?'selected':''}`} 
                      onClick={()=>setSolicitudSeleccionada(sol)}
                      style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'14px'}}>
                        <div style={{ flex: 1 }}>
                          <h4 style={{ 
                            color:'white', 
                            fontSize:'1.15rem', 
                            fontWeight:'700', 
                            marginBottom:'6px',
                            letterSpacing: '0.3px'
                          }}>
                            {sol.nombreCompleto}
                          </h4>
                          <p style={{ 
                            color:'#9ca3af', 
                            fontSize:'0.9rem', 
                            margin:0,
                            fontWeight: '500'
                          }}>
                            {sol.tipoCliente === 'mayorista' ? 'Mayorista' : 'Minorista'}
                          </p>
                        </div>
                        <span className={`badge-estado badge-${sol.estado}`}>
                          {sol.estado}
                        </span>
                      </div>
                      <div style={{ 
                        color:'#6b7280', 
                        fontSize:'0.9rem',
                        marginBottom: '6px',
                        fontWeight: '500'
                      }}>
                        {sol.departamento}
                      </div>
                      <div style={{ 
                        color:'#52525b', 
                        fontSize:'0.85rem',
                        fontWeight: '500'
                      }}>
                        {formatearFecha(sol.fechaSolicitud)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Detalles de Solicitud */}
            <div className="col-12 col-lg-7">
              {solicitudSeleccionada ? (
                <div className="detail-panel fade-in">
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'35px'}}>
                    <div>
                      <h3 style={{ 
                        color:'white', 
                        fontSize:'2rem', 
                        marginBottom:'12px', 
                        fontWeight:'800',
                        letterSpacing: '0.5px'
                      }}>
                        Detalles de Solicitud
                      </h3>
                      <span className={`badge-estado badge-${solicitudSeleccionada.estado}`}>
                        {solicitudSeleccionada.estado}
                      </span>
                    </div>
                    <button 
                      onClick={()=>setSolicitudSeleccionada(null)} 
                      style={{ 
                        background:'transparent', 
                        border:'2px solid #27272a', 
                        borderRadius:'12px', 
                        width: '48px',
                        height: '48px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color:'#9ca3af', 
                        cursor:'pointer',
                        fontSize: '1.4rem',
                        fontWeight: '300',
                        transition: 'all 0.3s ease'
                      }} 
                      onMouseEnter={(e)=> {
                        e.target.style.borderColor='#dc2626';
                        e.target.style.color='#dc2626';
                        e.target.style.transform='rotate(90deg)';
                      }} 
                      onMouseLeave={(e)=>{
                        e.target.style.borderColor='#27272a';
                        e.target.style.color='#9ca3af';
                        e.target.style.transform='rotate(0deg)';
                      }}
                    >
                      ✕
                    </button>
                  </div>

                  <div style={{ marginBottom:'35px'}}>
                    {[
                      {label: 'Nombre Completo', value: solicitudSeleccionada.nombreCompleto},
                      {label: 'Correo Electrónico', value: solicitudSeleccionada.correo},
                      {label: 'DUI', value: solicitudSeleccionada.dui},
                      {label: 'Teléfono', value: solicitudSeleccionada.telefono},
                      {label: 'Tipo de Cliente', value: solicitudSeleccionada.tipoCliente},
                      {label: 'Departamento', value: solicitudSeleccionada.departamento},
                      {label: 'Dirección Completa', value: solicitudSeleccionada.direccion},
                      {label: 'Fecha de Solicitud', value: formatearFecha(solicitudSeleccionada.fechaSolicitud)},
                      {label: 'Fecha de Revisión', value: solicitudSeleccionada.fechaRevision?formatearFecha(solicitudSeleccionada.fechaRevision):'Sin revisar'}
                    ].filter(item => item.value).map((item, idx) => (
                      <div key={idx} className="detail-row">
                        <div className="detail-label">
                          {item.label}
                        </div>
                        <div className="detail-value">{item.value}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ 
                    display:'flex', 
                    gap:'12px', 
                    flexWrap:'wrap',
                    paddingTop: '25px',
                    borderTop: '2px solid #27272a'
                  }}>
                    {solicitudSeleccionada.estado==='pendiente' && (
                      <>
                        <button 
                          className="btn-action btn-aprobar" 
                          onClick={()=>cambiarEstado(solicitudSeleccionada.id,'aprobada')}
                        >
                          <span style={{ position: 'relative', zIndex: 1 }}>Aprobar Solicitud</span>
                        </button>
                        <button 
                          className="btn-action btn-rechazar" 
                          onClick={()=>cambiarEstado(solicitudSeleccionada.id,'rechazada')}
                        >
                          <span style={{ position: 'relative', zIndex: 1 }}>Rechazar Solicitud</span>
                        </button>
                      </>
                    )}
                    <button 
                      className="btn-action btn-eliminar" 
                      onClick={()=>eliminarSolicitud(solicitudSeleccionada.id)}
                    >
                      <span style={{ position: 'relative', zIndex: 1 }}>Eliminar Registro</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ 
                  color:'#6b7280', 
                  textAlign:'center', 
                  padding:'100px 20px', 
                  border:'2px dashed #27272a', 
                  borderRadius:'20px',
                  background: 'rgba(39, 39, 42, 0.2)'
                }}>
                  <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ margin: '0 auto 25px', opacity: 0.3 }}>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="12" y1="18" x2="12" y2="12"></line>
                    <line x1="9" y1="15" x2="15" y2="15"></line>
                  </svg>
                  <p style={{ fontSize: '1.3rem', fontWeight: '600', margin: 0 }}>
                    Selecciona una solicitud para ver los detalles
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDistribuidorPage;