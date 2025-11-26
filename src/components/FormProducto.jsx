import { useState } from "react";
import { useProductosContext } from "../context/ProductosContext";

const FormProducto = ({ productoInicial = {}, modo = "agregar", onCerrar }) => {
  const [producto, setProducto] = useState(productoInicial);
  const { agregarProducto, editarProducto } = useProductosContext();

  const manejarChange = (evento) => {
    const { name, value } = evento.target;
    setProducto({ ...producto, [name]: value });
  };

  const manejarSubmit = async (evento) => {
    evento.preventDefault();
    if (modo === "agregar") {
      await agregarProducto(producto);
    } else {
      await editarProducto(producto);
    }
    onCerrar();
  };

  return (
    <div className="fixed inset-0 bg-[#000]/80 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 max-h-[calc(100vh-2rem)] overflow-y-auto">
        {/* Encabezado */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold tracking-tight text-inherit">
            {modo === "agregar" ? "Nuevo producto para Bruma" : "Editando tu producto"}
          </h3>
          <button
            type="button"
            onClick={onCerrar}
            className="text-inherit hover:text-[#83A899] text-lg font-bold"
            aria-label="Cerrar formulario"
          >
            ×
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={manejarSubmit} className="space-y-4">
          {/* Nombre */}
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-inherit">
              Nombre del producto
            </label>
            <input
              type="text"
              name="nombre"
              id="nombre"
              value={producto.nombre || ""}
              onChange={manejarChange}
              required
              placeholder="Ej: Vela de lavanda"
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-[#DC9EA7]/40 text-inherit"
            />
          </div>

          {/* Precio */}
          <div>
            <label htmlFor="precio" className="block text-sm font-medium text-inherit">
              Precio
            </label>
            <input
              type="number"
              name="precio"
              id="precio"
              value={producto.precio || ""}
              onChange={manejarChange}
              required
              min="0"
              step="any"
              placeholder="$0.00"
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-[#DC9EA7]/40 text-inherit"
            />
          </div>

          {/* Imagen */}
          <div>
            <label htmlFor="imagen" className="block text-sm font-medium text-inherit">
              URL de imagen
            </label>
            <input
              type="text"
              name="imagen"
              id="imagen"
              value={producto.imagen || ""}
              onChange={manejarChange}
              placeholder="https://ejemplo.com/imagen.jpg"
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-[#DC9EA7]/40 text-inherit"
            />
          </div>

          {/* Descripción */}
          <div>
            <label htmlFor="descripcion" className="block text-sm font-medium text-inherit">
              Descripción
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              rows="4"
              value={producto.descripcion || ""}
              onChange={manejarChange}
              required
              placeholder="Contanos qué hace especial a este producto..."
              className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-[#DC9EA7]/40 text-inherit"
            ></textarea>
          </div>

          {/* Acciones */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              onClick={onCerrar}
              className="px-4 py-2 rounded-md border font-medium text-[#DC9EA7] border-[#DC9EA7] hover:bg-[#DC9EA7] hover:text-white transition-colors duration-200"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-[#DC9EA7] text-white font-semibold hover:bg-[#83A899] transition-colors duration-200"
            >
              {modo === "agregar" ? "Agregar producto" : "Actualizar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormProducto;


