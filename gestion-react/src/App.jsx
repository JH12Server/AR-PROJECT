import { useState } from "react";

function App() {

  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const agregarProducto = () => {
    if (nombre === "" || precio === "") return;

    const nuevoProducto = {
      id: Date.now(),
      nombre,
      precio
    };

    setProductos([...productos, nuevoProducto]);
    limpiarFormulario();
  };

  const eliminarProducto = (id) => {
    setProductos(productos.filter(p => p.id !== id));
  };

  const editarProducto = (producto) => {
    setNombre(producto.nombre);
    setPrecio(producto.precio);
    setEditandoId(producto.id);
  };

  const guardarEdicion = () => {
    setProductos(productos.map(p =>
      p.id === editandoId
        ? { ...p, nombre, precio }
        : p
    ));

    limpiarFormulario();
  };

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setEditandoId(null);
  };

  return (
    <div className="container">
      <h1>Gestión de Productos</h1>

      <div className="formulario">
        <input
          type="text"
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />

        {editandoId ? (
          <button onClick={guardarEdicion}>Guardar</button>
        ) : (
          <button onClick={agregarProducto}>Agregar</button>
        )}
      </div>

      <ul className="lista">
        {productos.map((producto) => (
          <li key={producto.id}>
            <span>
              {producto.nombre} - ${producto.precio}
            </span>

            <div>
              <button onClick={() => editarProducto(producto)}>
                Editar
              </button>
              <button onClick={() => eliminarProducto(producto.id)}>
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

