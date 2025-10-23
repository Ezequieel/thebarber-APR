import React, { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    const auth = getAuth();

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin-distribuidor");
    } catch (err) {
      console.error(err);
      setError("Correo o contraseña incorrectos.");
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    navigate(-1);
  };

  return (
    <>
      <link 
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" 
        rel="stylesheet"
      />
      
      <style>{`
        body {
          font-family: 'Poppins', sans-serif;
          margin: 0;
          padding: 0;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .login-left {
          animation: slideInLeft 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .login-right {
          animation: slideInRight 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .input-field {
          background: transparent;
          border: none;
          border-bottom: 2px solid #27272a;
          padding: 15px 0;
          color: white;
          font-size: 1rem;
          transition: all 0.3s ease;
          width: 100%;
          font-family: 'Poppins', sans-serif;
          font-weight: 400;
        }

        .input-field:focus {
          border-bottom-color: #dc2626;
          outline: none;
        }

        .input-field::placeholder {
          color: #6b7280;
          font-weight: 300;
        }

        .input-label {
          color: #9ca3af;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
          display: block;
        }

        .btn-login {
          background: linear-gradient(135deg, #dc2626, #991b1b);
          border: none;
          border-radius: 0;
          padding: 18px 40px;
          color: white;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.4s ease;
          text-transform: uppercase;
          letter-spacing: 2px;
          position: relative;
          overflow: hidden;
          clip-path: polygon(0 0, 100% 0, 95% 100%, 0% 100%);
        }

        .btn-login::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.6s;
        }

        .btn-login:hover:not(:disabled)::before {
          left: 100%;
        }

        .btn-login:hover:not(:disabled) {
          transform: translateX(10px);
          box-shadow: -5px 5px 20px rgba(220, 38, 38, 0.5);
        }

        .btn-login:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .close-btn {
          position: absolute;
          top: 30px;
          right: 30px;
          background: transparent;
          border: 2px solid #27272a;
          color: #9ca3af;
          width: 50px;
          height: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1.5rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }

        .close-btn:hover {
          border-color: #dc2626;
          color: #dc2626;
          transform: rotate(90deg);
        }

        .toggle-password {
          position: absolute;
          right: 0;
          bottom: 15px;
          background: transparent;
          border: none;
          color: #6b7280;
          cursor: pointer;
          padding: 0;
          transition: all 0.3s ease;
        }

        .toggle-password:hover {
          color: #dc2626;
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        .error-shake {
          animation: shake 0.4s ease-in-out;
        }

        .logo-float {
          animation: float 3s ease-in-out infinite;
        }

        @media (max-width: 768px) {
          .login-container {
            flex-direction: column !important;
          }
          .login-left, .login-right {
            width: 100% !important;
            min-height: 50vh !important;
          }
        }
      `}</style>

      <div style={styles.container} className="login-container">
        {/* Botón cerrar */}
        <button onClick={handleClose} className="close-btn">✕</button>

        {/* Lado Izquierdo - Branding */}
        <div style={styles.leftSide} className="login-left">
          <div style={styles.brandingContent}>
            <div className="logo-float">
              <img 
                src="https://i.ibb.co/93SQb4SY/Logo-Barber-Blanco.png" 
                alt="The Barber" 
                style={styles.logo}
              />
            </div>
            <h1 style={styles.brandTitle}>
              THE BARBER
            </h1>
            <div style={styles.brandLine}></div>
            <p style={styles.brandSubtitle}>
              Panel de Administración
            </p>
            <p style={styles.brandDescription}>
              Gestiona tu negocio con estilo y profesionalismo
            </p>
          </div>

          {/* Decoración geométrica */}
          <div style={styles.geometricShape1}></div>
          <div style={styles.geometricShape2}></div>
        </div>

        {/* Lado Derecho - Formulario */}
        <div style={styles.rightSide} className="login-right">
          <div style={styles.formContainer}>
            <div style={styles.formHeader}>
              <h2 style={styles.formTitle}>Iniciar Sesión</h2>
              <p style={styles.formSubtitle}>Accede a tu cuenta para continuar</p>
            </div>

            <form onSubmit={handleLogin} style={styles.form}>
              <div style={styles.inputGroup}>
                <label className="input-label">Correo Electrónico</label>
                <input
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-field"
                  disabled={isLoading}
                />
              </div>

              <div style={styles.inputGroup}>
                <label className="input-label">Contraseña</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="input-field"
                    disabled={isLoading}
                    style={{ paddingRight: '40px' }}
                  />
                  <button 
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                      </svg>
                    ) : (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div style={styles.errorBox} className="error-shake">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <button 
                type="submit" 
                className="btn-login" 
                disabled={isLoading}
                style={{ marginTop: '40px' }}
              >
                {isLoading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}>
                      <circle cx="12" cy="12" r="10" strokeDasharray="31.4 31.4" strokeLinecap="round"></circle>
                    </svg>
                    Cargando...
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    Ingresar
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                )}
              </button>
            </form>

            <div style={styles.footer}>
              <div style={styles.securityBadge}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
                <span style={styles.securityText}>Conexión segura SSL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const styles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    animation: 'fadeIn 0.5s ease-out',
    overflow: 'hidden'
  },
  leftSide: {
    flex: 1,
    background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    borderRight: '3px solid #dc2626'
  },
  brandingContent: {
    textAlign: 'center',
    zIndex: 2,
    padding: '40px'
  },
  logo: {
    height: '120px',
    width: 'auto',
    marginBottom: '30px',
    filter: 'drop-shadow(0 10px 30px rgba(220, 38, 38, 0.5))'
  },
  brandTitle: {
    color: 'white',
    fontSize: '3.5rem',
    fontWeight: '800',
    margin: '0 0 20px 0',
    letterSpacing: '8px',
    textShadow: '0 0 30px rgba(220, 38, 38, 0.5)'
  },
  brandLine: {
    width: '100px',
    height: '3px',
    background: 'linear-gradient(90deg, transparent, #dc2626, transparent)',
    margin: '0 auto 20px'
  },
  brandSubtitle: {
    color: '#dc2626',
    fontSize: '1.2rem',
    fontWeight: '600',
    margin: '0 0 15px 0',
    letterSpacing: '3px',
    textTransform: 'uppercase'
  },
  brandDescription: {
    color: '#9ca3af',
    fontSize: '1rem',
    fontWeight: '300',
    margin: 0,
    letterSpacing: '1px'
  },
  geometricShape1: {
    position: 'absolute',
    top: '-100px',
    right: '-100px',
    width: '300px',
    height: '300px',
    border: '2px solid rgba(220, 38, 38, 0.2)',
    borderRadius: '50%',
    zIndex: 1
  },
  geometricShape2: {
    position: 'absolute',
    bottom: '-150px',
    left: '-150px',
    width: '400px',
    height: '400px',
    border: '2px solid rgba(220, 38, 38, 0.1)',
    transform: 'rotate(45deg)',
    zIndex: 1
  },
  rightSide: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px',
    position: 'relative'
  },
  formContainer: {
    width: '100%',
    maxWidth: '450px'
  },
  formHeader: {
    marginBottom: '50px'
  },
  formTitle: {
    color: 'white',
    fontSize: '2.5rem',
    fontWeight: '800',
    margin: '0 0 10px 0',
    letterSpacing: '-1px'
  },
  formSubtitle: {
    color: '#6b7280',
    fontSize: '1rem',
    fontWeight: '400',
    margin: 0
  },
  form: {
    width: '100%'
  },
  inputGroup: {
    marginBottom: '35px'
  },
  errorBox: {
    background: 'rgba(220, 38, 38, 0.1)',
    border: '1px solid rgba(220, 38, 38, 0.3)',
    borderLeft: '4px solid #dc2626',
    padding: '15px 20px',
    color: '#fca5a5',
    fontSize: '0.9rem',
    marginTop: '25px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontWeight: '500'
  },
  footer: {
    marginTop: '40px',
    paddingTop: '30px',
    borderTop: '1px solid #27272a'
  },
  securityBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    justifyContent: 'center'
  },
  securityText: {
    color: '#10b981',
    fontSize: '0.85rem',
    fontWeight: '500'
  }
};

export default Login; 