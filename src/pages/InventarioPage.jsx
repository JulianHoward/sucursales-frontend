import React, { useEffect, useState } from "react";
import "../css/InventarioPage.css";

function InventarioPage() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8082/api/sucursales/inventario/all")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error("Error fetching inventario:", err));
  }, []);

  return (
    <div className="inventario-container">
      <h1 className="titulo">Inventario General</h1>

      <div className="productos-grid">
        {productos.length > 0 ? (
          productos.map((p, index) => (
            <div className="producto-card" key={index}>
              <h2>{p.name}</h2>
              <p><strong>Marca:</strong> {p.brand}</p>
              <p><strong>Cantidad:</strong> {p.cantidad} unidades</p>
              <p><strong>Precio:</strong> ${p.price}</p>
              <p><strong>Sucursal:</strong> {p.sucursalId}</p>
            </div>
          ))
        ) : (
          <p className="no-data">No hay productos disponibles</p>
        )}
      </div>
    </div>
  );
}

export default InventarioPage;
