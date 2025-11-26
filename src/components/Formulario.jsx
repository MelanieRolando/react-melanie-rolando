import { useState } from "react";

const Formulario = () => {
  const [nombre, setNombre] = useState("");

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    alert(`Formulario enviado por: ${nombre}`);
  };

  return (
    <form
      onSubmit={manejarEnvio}
      className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-800 text-center">
        ¿Querés dejar tu nombre?
      </h2>

      <div>
        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">
          Nombre
        </label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(evento) => setNombre(evento.target.value)}
          placeholder="Escribí tu nombre acá..."
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-gray-300"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-black text-white py-2 rounded-md font-semibold hover:bg-gray-800 transition"
      >
        Enviar
      </button>
    </form>
  );
};

export default Formulario;
