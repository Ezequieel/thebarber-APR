import React, { useState, useEffect } from 'react';

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    const url = 'https://api.whatsapp.com/send?phone=50379973272&text=Hola+quiero+saber+m%C3%A1s';
    window.open(url, '_blank');
  };

  return (
    <>
      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .whatsapp-float-button {
          position: fixed;
          bottom: 30px;
          left: 30px;
          z-index: 9999;
          cursor: pointer;
          transition: all 0.3s ease;
          animation: slideInLeft 0.5s ease-out;
        }

        .whatsapp-float-button:hover {
          transform: scale(1.1);
        }

        .whatsapp-circle {
          width: 65px;
          height: 65px;
          background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.5);
          transition: all 0.3s ease;
        }

        .whatsapp-float-button:hover .whatsapp-circle {
          box-shadow: 0 6px 30px rgba(37, 211, 102, 0.7);
        }

        .whatsapp-icon {
          width: 65px;
          height: 65px;
        }

        .whatsapp-tooltip {
          position: absolute;
          left: 80px;
          top: 50%;
          transform: translateY(-50%);
          background: white;
          color: #1a1a1a;
          padding: 12px 20px;
          border-radius: 10px;
          font-size: 0.95rem;
          font-weight: 600;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          font-family: 'Poppins', sans-serif;
        }

        .whatsapp-tooltip::before {
          content: '';
          position: absolute;
          left: -8px;
          top: 50%;
          transform: translateY(-50%);
          width: 0;
          height: 0;
          border-top: 8px solid transparent;
          border-bottom: 8px solid transparent;
          border-right: 8px solid white;
        }

        .whatsapp-float-button:hover .whatsapp-tooltip {
          opacity: 1;
          left: 85px;
        }

        @media (max-width: 768px) {
          .whatsapp-float-button {
            bottom: 20px;
            left: 20px;
          }

          .whatsapp-circle {
            width: 60px;
            height: 60px;
          }

          .whatsapp-icon {
            width: 60px;
            height: 60px;
          }

          .whatsapp-tooltip {
            display: none;
          }
        }
      `}</style>

      {isVisible && (
        <div className="whatsapp-float-button" onClick={handleClick}>
          <div className="whatsapp-circle">
            <img
              src="https://images.icon-icons.com/1476/PNG/512/whatsapp_101778.png"
              alt="WhatsApp"
              className="whatsapp-icon"
            />
          </div>
          <div className="whatsapp-tooltip">
            ¿Necesitas ayuda? Chatea con nosotros
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsAppButton;