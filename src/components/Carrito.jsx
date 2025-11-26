import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";
import TrashIcon from "../assets/TrashIcon";

const Carrito = () => {
  const { carrito, eliminarDelCarrito, actualizarCantidad } = useContext(CarritoContext);

  const subtotal = carrito.reduce((acc, producto) => {
    const cantidad = producto.cantidad || 1;
    return acc + producto.precio * cantidad;
  }, 0);

  const envio = 0;
  const total = subtotal + envio;

  const handleCantidad = (indice, operacion) => {
    const producto = carrito[indice];
    const cantidadActual = producto.cantidad || 1;

    if (operacion === "incrementar") {
      actualizarCantidad(indice, cantidadActual + 1);
    } else if (operacion === "decrementar") {
      if (cantidadActual === 1) {
        eliminarDelCarrito(indice);
      } else {
        actualizarCantidad(indice, cantidadActual - 1);
      }
    }
  };

  if (carrito.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <img
            src="https://i.imgur.com/1Bd4kRN.png"
            alt="Carrito vacío con gatito"
            className="w-[70%] max-w-[160px] mx-auto mb-6"
          />
          <h2 className="text-2xl font-semibold mb-2 text-inherit">
            Tu carrito está vacío por ahora
          </h2>
          <p className="text-sm mb-6 italic text-inherit">
            Aún no elegiste nada... ¿Te muestro algo que te inspire?
          </p>
          <a
            href="/"
            className="inline-block bg-[#DC9EA7] text-white px-6 py-3 rounded-md font-medium hover:bg-[#83A899] transition-colors duration-200"
          >
            Volver a la tienda
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-xl font-semibold tracking-tight text-inherit mb-8">Tu selección en Bruma</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {carrito.map((producto, indice) => {
            const cantidad = producto.cantidad || 1;
            const precioTotal = producto.precio * cantidad;

            return (
              <div
                key={indice}
                className="bg-gradient-to-t from-[#F6E5DC]/20 to-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex shrink-0">
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      className="w-full sm:w-32 sm:h-32 object-cover rounded-md"
                    />
                  </div>

                  <div className="flex grow flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-inherit mb-1">
                        {producto.nombre}
                      </h3>
                      <p className="text-sm text-inherit mb-3">
                        {producto.descripcion || "Este producto tiene algo especial..."}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-inherit">
                          Cantidad:
                        </span>
                        <div className="flex items-center border border-gray-300 rounded-md">
                          <button
                            onClick={() => handleCantidad(indice, "decrementar")}
                            className="px-3 py-1 text-inherit hover:bg-gray-100 transition-colors duration-150 font-semibold"
                          >
                            −
                          </button>
                          <span className="px-4 py-1 font-medium text-inherit min-w-[40px] text-center">
                            {cantidad}
                          </span>
                          <button
                            onClick={() => handleCantidad(indice, "incrementar")}
                            className="px-3 py-1 text-inherit hover:bg-gray-100 transition-colors duration-150 font-semibold"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <div className="text-right">
                          <p className="text-lg font-bold text-inherit">
                            ${precioTotal.toLocaleString("es-AR")}
                          </p>
                          {cantidad > 1 && (
                            <p className="text-xs text-inherit">
                              ${producto.precio.toLocaleString("es-AR")} c/u
                            </p>
                          )}
                        </div>

                        <button
                          onClick={() => eliminarDelCarrito(indice)}
                          className="p-2 hover:bg-red-50 rounded-md transition-colors duration-150"
                          aria-label="Eliminar producto"
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-4">
            <h2 className="text-lg font-bold text-inherit mb-6">Resumen de tu momento</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-inherit">
                <span>Subtotal</span>
                <span className="font-medium text-inherit">${subtotal.toLocaleString("es-AR")}</span>
              </div>

              <div className="flex justify-between text-inherit">
                <span>Envío</span>
                <span className="font-medium">
                  {envio === 0 ? (
                    <span className="text-[#83A899]">¡Gratis!</span>
                  ) : (
                    `$${envio.toLocaleString("es-AR")}`
                  )}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-inherit">Total</span>
                  <span className="text-xl font-bold text-inherit">
                    ${total.toLocaleString("es-AR")}
                  </span>
                </div>
              </div>
            </div>

            <button className="w-full bg-[#DC9EA7] text-white py-3 px-4 rounded-md font-semibold hover:bg-[#83A899] transition-colors duration-200 mb-3">
              Finalizar compra
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carrito;

