import { useState } from "react";
import { Link } from "react-router-dom";
import { useProductosContext } from "../context/ProductosContext";

const Productos = () => {
  const { productos, cargando, error } = useProductosContext();

  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 8;

  const indiceInicial = (paginaActual - 1) * productosPorPagina;
  const productosVisibles = productos.slice(
    indiceInicial,
    indiceInicial + productosPorPagina
  );

  const totalPaginas = Math.ceil(productos.length / productosPorPagina);

  if (cargando) {
    return (
      <div className="text-center py-10 italic">
        Cargando productos...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-600 font-semibold">
        {error}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-[60px] sm:px-6 lg:max-w-7xl lg:px-8">
      <h2 className="text-xl font-semibold tracking-tight mb-4">
        Productos
      </h2>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
        {productosVisibles.map((producto) => (
          <div
            key={producto.id}
            className="group relative rounded-md p-4 bg-gradient-to-t from-[#F6E5DC]/50 to-white border border-gray-200 shadow-sm transition-shadow duration-200"
          >
            <img
              alt={producto.nombre}
              src={producto.imagen}
              className="aspect-square w-full rounded-md border border-gray-100 bg-gray-50 object-cover group-hover:opacity-80 transition duration-200 lg:aspect-auto lg:h-80"
            />
            <div className="mt-4 flex justify-between items-center">
              <h3 className="text-sm font-medium text-inherit">
                <Link to={`/productos/${producto.id}`}>
                  <span aria-hidden="true" className="absolute inset-0" />
                  {producto.nombre}
                </Link>
              </h3>
              <p className="text-sm font-semibold text-inherit">
                ${producto.precio.toLocaleString("es-AR")}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Paginación con separación */}
      <div className="flex justify-center gap-2 mt-[42px]">
        <button
          onClick={() => setPaginaActual(paginaActual - 1)}
          disabled={paginaActual === 1}
          className="px-3 py-1 rounded-md bg-[#DC9EA7] text-white disabled:opacity-50 transition-colors"
        >
          Anterior
        </button>

        {Array.from({ length: totalPaginas }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => setPaginaActual(index + 1)}
            className={`px-3 py-1 rounded-md transition-colors ${
              paginaActual === index + 1
                ? "bg-[#DC9EA7] text-white"
                : "bg-[#F6E5DC] hover:bg-[#DC9EA7] hover:text-white"
            }`}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => setPaginaActual(paginaActual + 1)}
          disabled={paginaActual === totalPaginas}
          className="px-3 py-1 rounded-md bg-[#DC9EA7] text-white disabled:opacity-50 transition-colors"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default Productos;








