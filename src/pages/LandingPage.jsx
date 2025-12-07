import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Chatbot from "./Chatbot.jsx";

function LandingPage() {
  const [sucursales, setSucursales] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8082/api/sucursales")
      .then((res) => res.json())
      .then((data) => setSucursales(data))
      .catch((err) => console.error("Error fetching sucursales:", err));
  }, []);

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "Segoe UI, Arial, sans-serif",
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "2.2rem",
          marginBottom: "1rem",
          color: "#222",
        }}
      >
        Bienvenido a Sucursales
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <button
          onClick={() => navigate("/sucursales")}
          style={{
            padding: "10px 20px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Gestión de Sucursales
        </button>

        <button
          onClick={() => navigate("/inventario")}
          style={{
            padding: "10px 20px",
            backgroundColor: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Inventario
        </button>
      </div>

      <h2 style={{ fontSize: "1.6rem", marginBottom: "1rem", color: "#333" }}>
        Lista de Sucursales:
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1rem",
        }}
      >
        {sucursales.length > 0 ? (
          sucursales.map((sucursal) => (
            <div
              key={sucursal.id}
              style={{
                background: "white",
                padding: "1rem",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                borderLeft: "4px solid #2563eb",
              }}
            >
              <h3 style={{ margin: 0, fontSize: "1.2rem", color: "#222" }}>
                {sucursal.nombre}
              </h3>
              <p style={{ margin: "6px 0 0 0", color: "#555" }}>
                📍 {sucursal.direccion}
              </p>
            </div>
          ))
        ) : (
          <p style={{ color: "#666" }}>No hay sucursales disponibles</p>
        )}
      </div>

      {/* Agregamos el Chatbot */}
      <Chatbot sessionId="4" />
    </div>
  );
}

export default LandingPage;
