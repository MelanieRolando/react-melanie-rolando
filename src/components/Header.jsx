import { useAuthContext } from '../context/AuthContext';
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import UserIcon from '../assets/UserIcon';
import BagIcon from '../assets/BagIcon';
import logo from '../assets/bruma-logo.png';
import { CarritoContext } from '../context/CarritoContext';

const Header = () => {
  const { usuario, logout } = useAuthContext();
  const { carrito } = useContext(CarritoContext);
  const estaLogeado = !!usuario;
  const esAdmin = usuario?.rol === 'admin';
  const contadorEnCarrito = carrito.length;

  return (
    <header
      className="w-full font-sans font-normal"
      style={{ fontFamily: 'Poppins, sans-serif' }}
    >
      {/* Barra superior */}
      <div className="w-screen -ml-[calc(50vw-50%)] bg-[#DC9EA7] text-white text-center text-base py-3">
        Envíos sin cargo desde $50.000 | Cambios fáciles y gratuitos
      </div>

      {/* Franja media */}
      <div className="w-screen -ml-[calc(50vw-50%)] bg-[#F6E5DC]">
        <div className="max-w-screen-xl mx-auto px-6 h-[146px] grid grid-cols-3 items-center">
          {/* Columna izquierda */}
          <div />

          {/* Logo */}
          <div className="flex justify-center items-center h-full">
            <Link to="/">
              <img
                src={logo}
                alt="Bruma Store logo"
                className="h-[138px] object-contain my-[10px]"
              />
            </Link>
          </div>

          {/* Columna derecha: login + carrito */}
          <div className="flex justify-end items-center gap-4">
            {estaLogeado ? (
              <>
                {esAdmin ? (
                  <Link
                    to="/admin"
                    className="text-sm font-medium text-gray-700 hover:underline"
                  >
                    Hola, {usuario.nombre}
                  </Link>
                ) : (
                  <span className="text-sm font-medium text-gray-700">
                    Hola, {usuario.nombre}
                  </span>
                )}
                <button
                  onClick={logout}
                  className="rounded-md bg-[#DC9EA7] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#83A899] transition-colors duration-200"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <Link to="/login">
                <button className="flex items-center justify-center gap-2 rounded-md bg-[#DC9EA7] px-4 py-2 text-sm font-medium text-white hover:bg-[#83A899] transition-colors duration-200">
                  <UserIcon className="w-5 h-5 text-[#464646]" />
                  <span>Ingresar</span>
                </button>
              </Link>
            )}

            <Link to="/carrito" className="relative flex items-center text-gray-700">
              <BagIcon className="w-6 h-6" />
              {contadorEnCarrito > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#DC9EA7] text-white text-xs font-normal rounded-full w-5 h-5 flex items-center justify-center">
                  {contadorEnCarrito}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="w-screen -ml-[calc(50vw-50%)] bg-[#EEDBD3]">
        <div className="max-w-screen-xl mx-auto flex justify-center gap-8 py-3 px-6 text-base font-medium text-gray-700">
          <Link to="/" className="hover:underline">Inicio</Link>
          <Link to="/accesorios" className="hover:underline">Accesorios</Link>
          <Link to="/moda" className="hover:underline">Moda</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;


























