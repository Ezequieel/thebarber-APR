import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { getAuth, onAuthStateChanged } from "firebase/auth";

import Home from "./pages/Home";
import Login from "./pages/Login";
import CatalogoPage from "./pages/CatalogoPage";
import DistribuidorPage from "./pages/DistribuidorPage";
import AdminDistribuidorPage from "./pages/AdminDistribuidorPage";
import ContactoPage from "./pages/ContactoPage";  

function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Cargando...</p>;

  if (!user) return <Navigate to="/login" />;

  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/catalogo" element={<CatalogoPage />} />
        <Route path="/distribuidores" element={<DistribuidorPage />} />
        <Route path="/contacto" element={<ContactoPage />} />

        {/* Ruta protegida */}
        <Route
          path="/admin-distribuidor"
          element={
            <ProtectedRoute>
              <AdminDistribuidorPage />
            </ProtectedRoute>
          }
        />

        {/* ruta inexistente */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
