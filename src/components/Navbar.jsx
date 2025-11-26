import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="w-full bg-[#d9c0d8] py-4">
      <ul className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10">
        <li>
          <Link 
            to="/" 
            className="text-xl md:text-lg font-medium hover:text-black transition-colors duration-200 hover:underline underline-offset-4"
          >
            Inicio
          </Link>
        </li>
        <li>
          <Link 
            to="/accesorios" 
            className="text-xl md:text-lg font-medium hover:text-black transition-colors duration-200 hover:underline underline-offset-4"
          >
            Accesorios
          </Link>
        </li>
        <li>
          <Link 
            to="/moda" 
            className="text-xl md:text-lg font-medium hover:text-black transition-colors duration-200 hover:underline underline-offset-4"
          >
            Moda
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

