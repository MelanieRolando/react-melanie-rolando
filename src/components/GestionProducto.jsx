import { useState } from "react";
import FormProducto from "./FormProducto";
import { useProductosContext } from "../context/ProductosContext";
import CirclePlus from "../assets/CirclePlus";
import SquarePen from "../assets/SquarePen";
import TrashIcon from "../assets/TrashIcon";

const GestionProductos = () => {
  const { productos, eliminarProducto } = useProductosContext();
  const [mostrarForm, setMostrarForm] = useState(false);
  const [modoFormulario, setModoFormulario] = useState("agregar");
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [productoAEliminar, setProductoAEliminar] = useState(null);

  const abrirFormularioAgregar = () => {
    setModoFormulario("agregar");
    setProductoSeleccionado(null);
    setMostrarForm(true);
  };

  const abrirFormularioEditar = (producto) => {
    setModoFormulario("editar");
    setProductoSeleccionado(producto);
    setMostrarForm(true);
  };

  const cerrarFormulario = () => {
    setMostrarForm(false);
    setProductoSeleccionado(null);
  };

  const confirmarEliminacion = (producto) => {
    setProductoAEliminar(producto);
  };

  const handleEliminar = () => {
    if (productoAEliminar) {
      eliminarProducto(productoAEliminar.id);
      setProductoAEliminar(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <h2 className="mt-10 text-xl/9 font-semibold tracking-tight text-inherit">
          Lista de productos
        </h2>
        <button
          onClick={abrirFormularioAgregar}
          className="flex items-center justify-center gap-2 bg-[#DC9EA7] text-white px-4 py-2 rounded-md font-medium hover:bg-[#83A899] transition-colors duration-200"
        >
          <CirclePlus className="w-4 h-4" />
          <span className="text-sm">Agregar producto</span>
        </button>
      </div>

      {/* Lista de productos */}
      {productos.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
          <p className="text-inherit text-lg">No hay productos</p>
        </div>
      ) : (
        <div className="space-y-4">
          {productos.map((producto) => (
            <div
              key={producto.id}
              className="bg-gradient-to-t from-[#F6E5DC]/25 to-white border border-gray-200 rounded-xl p-6 hover:shadow-sm transition-shadow duration-200"
            >
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                {/* Imagen del producto */}
                <div className="flex-shrink-0 w-full sm:w-32">
                  <img 
                    src={producto.imagen} 
                    alt={producto.nombre}
                    className="w-full sm:w-32 sm:h-32 object-cover rounded-md border border-gray-100"
                  />
                </div>

                {/* Información del producto */}
                <div className="grow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 w-full">
                  <div className="flex flex-col grow">
                    <h3 className="text-base font-medium text-inherit mb-1">
                      {producto.nombre}
                    </h3>
                    <p className="text-lg font-semibold text-inherit">
                      ${producto.precio?.toLocaleString('es-AR')}
                    </p>
                  </div>

                  {/* Botones de editar y eliminar */}
                  <div className="flex gap-3 sm:shrink-0">
                    <button
                      onClick={() => abrirFormularioEditar(producto)}
                      className="flex items-center justify-center gap-2 bg-[#83A899] text-white px-4 py-2 rounded-md font-medium hover:bg-[#6f9486] transition-colors duration-200"
                    >
                      <SquarePen className="w-4 h-4" />
                      <span className="text-sm">Editar</span>
                    </button>
                    <button
                      onClick={() => confirmarEliminacion(producto)}
                      className="flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-colors duration-200"
                      style={{
                        backgroundColor: "#DC9EA7",
                        color: "#ffffff",
                      }}
                    >
                      <TrashIcon className="w-5 h-5 text-white" />
                      <span className="text-sm">Eliminar</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de confirmación de eliminar */}
      {productoAEliminar && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl border border-[#DC9EA7]/40">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-[#DC9EA7] p-3 rounded-full">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-inherit">Confirmar eliminación</h3>
                <p className="text-sm text-inherit mt-1">Esta acción no se puede deshacer</p>
              </div>
            </div>
            
            <div className="mb-6">
              <p className="text-inherit">
                ¿Estás segura que querés eliminar <span className="font-semibold">"{productoAEliminar.nombre}"</span>?
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setProductoAEliminar(null)}
                className="flex-1 px-4 py-2.5 border-1 border-[#DC9EA7] text-[#DC9EA7] rounded-md font-medium hover:bg-[#DC9EA7] hover:text-white transition-colors duration-200"
              >
                Cancelar
              </button>
              <button
                onClick={handleEliminar}
                className="flex-1 px-4 py-2.5 bg-[#DC9EA7] text-white rounded-md font-medium hover:bg-[#83A899] transition-colors duration-200"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal - Formulario */}
      {mostrarForm && (
        <FormProducto
          productoInicial={productoSeleccionado || {}}
          modo={modoFormulario}
          onCerrar={cerrarFormulario}
        />
      )}
    </div>
  );
};

export default GestionProductos;




