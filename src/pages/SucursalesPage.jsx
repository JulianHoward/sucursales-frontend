import React, { useEffect, useState } from "react";

function SucursalesPage() {
  const [sucursales, setSucursales] = useState([]);
  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [editingId, setEditingId] = useState(null);

  const apiUrl = "http://localhost:8082/api/sucursales";

  const fetchSucursales = () => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setSucursales(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchSucursales();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `${apiUrl}/${editingId}` : apiUrl;

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, direccion }),
    })
      .then((res) => res.json())
      .then(() => {
        fetchSucursales();
        setNombre("");
        setDireccion("");
        setEditingId(null);
      })
      .catch((err) => console.error(err));
  };

  const handleEdit = (s) => {
    setNombre(s.nombre);
    setDireccion(s.direccion);
    setEditingId(s.id);
  };

  const handleDelete = (id) => {
    fetch(`${apiUrl}/${id}`, { method: "DELETE" })
      .then(() => fetchSucursales())
      .catch((err) => console.error(err));
  };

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
          fontSize: "2rem",
          marginBottom: "2rem",
          color: "#222",
        }}
      >
        CRUD de Sucursales
      </h1>

      {/* FORMULARIO */}
      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: "1.5rem",
          borderRadius: "12px",
          maxWidth: "500px",
          margin: "0 auto 2rem auto",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: "1rem", color: "#333" }}>
          {editingId ? "Editar Sucursal" : "Crear Nueva Sucursal"}
        </h2>

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
          }}
        />

        <input
          type="text"
          placeholder="Dirección"
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: editingId ? "#eab308" : "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          {editingId ? "Actualizar" : "Crear"}
        </button>
      </form>

      {/* LISTA DE SUCURSALES */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1rem",
        }}
      >
        {sucursales.map((s) => (
          <div
            key={s.id}
            style={{
              background: "white",
              padding: "1rem",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              borderLeft: "4px solid #2563eb",
            }}
          >
            <h3 style={{ margin: 0, fontSize: "1.2rem", color: "#222" }}>
              {s.nombre}
            </h3>
            <p style={{ margin: "8px 0", color: "#555" }}>📍 {s.direccion}</p>

            <div style={{ display: "flex", gap: "0.5rem", marginTop: "10px" }}>
              <button
                onClick={() => handleEdit(s)}
                style={{
                  flex: 1,
                  padding: "8px",
                  backgroundColor: "#facc15",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Editar
              </button>

              <button
                onClick={() => handleDelete(s.id)}
                style={{
                  flex: 1,
                  padding: "8px",
                  backgroundColor: "#dc2626",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SucursalesPage;
