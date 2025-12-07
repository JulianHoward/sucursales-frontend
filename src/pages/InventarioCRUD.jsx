import React, { useEffect, useState } from "react";
import "../css/InventarioCRUD.css";

function InventarioCRUD() {
  const [productos, setProductos] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [form, setForm] = useState({
    producto: "",
    brand: "",
    price: "",
    cantidad: "",
    sucursalId: "",
  });

  const apiUrl = "http://localhost:8082/api/sucursales/inventario";
  const apiAllUrl = "http://localhost:8082/api/sucursales/inventario/all";
  const sucursalesUrl = "http://localhost:8082/api/sucursales";

  useEffect(() => {
    fetch(apiAllUrl)
      .then((res) => res.json())
      .then((data) => setProductos(data));

    fetch(sucursalesUrl)
      .then((res) => res.json())
      .then((data) => setSucursales(data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      name: form.producto,
      brand: form.brand,
      price: parseFloat(form.price),
      cantidad: parseInt(form.cantidad),
      sucursalId: parseInt(form.sucursalId),
    };

    fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then(() => {
        setForm({
          producto: "",
          brand: "",
          price: "",
          cantidad: "",
          sucursalId: "",
        });
        fetch(apiAllUrl)
          .then((res) => res.json())
          .then((data) => setProductos(data));
      });
  };

  const handleDelete = (id) => {
    fetch(`${apiUrl}/${id}`, { method: "DELETE" })
      .then(() => fetch(apiAllUrl))
      .then((res) => res.json())
      .then((data) => setProductos(data));
  };

  return (
    <div className="inventario-container">

      <h1 className="title">Gestión de Inventario</h1>

      {/* Formulario */}
      <div className="card">
        <h2 className="card-title">Crear Nuevo Producto</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <input
            type="text"
            placeholder="Producto"
            value={form.producto}
            onChange={(e) => setForm({ ...form, producto: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Marca"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Precio"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Cantidad"
            value={form.cantidad}
            onChange={(e) => setForm({ ...form, cantidad: e.target.value })}
            required
          />

          <select
            value={form.sucursalId}
            onChange={(e) => setForm({ ...form, sucursalId: e.target.value })}
            required
          >
            <option value="">Selecciona una sucursal</option>
            {sucursales.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nombre} – {s.direccion}
              </option>
            ))}
          </select>

          <button className="btn-primary" type="submit">Crear Producto</button>
        </form>
      </div>

      {/* Productos */}
      <div className="card">
        <h2 className="card-title">Listado de Productos</h2>

        {productos.length === 0 ? (
          <p className="no-data">No hay productos disponibles.</p>
        ) : (
          <ul className="product-list">
            {productos.map((p) => (
              <li key={p.id} className="product-item">
                <div>
                  <h3>{p.name}</h3>
                  <p className="text-muted">
                    Marca: {p.brand} — Cantidad: {p.cantidad} — Precio: ${p.price}
                  </p>
                  <small className="text-light">Sucursal ID: {p.sucursalId}</small>
                </div>

                <button className="btn-danger" onClick={() => handleDelete(p.id)}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default InventarioCRUD;
