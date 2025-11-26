const Footer = () => {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="w-screen -ml-[calc(50vw-50%)] bg-[#DC9EA7] text-center py-10 mt-auto mb-0">
      
      {/* Contenedor centrado */}
      <div className="max-w-screen-xl mx-auto px-6">

        {/* Sección de enlaces */}
        <ul className="flex justify-center gap-10 mb-6 text-sm">
          <li>
            <a href="#" className="text-white hover:text-gray-100 transition-colors">
              Sobre Bruma
            </a>
          </li>
          <li>
            <a href="#" className="text-white hover:text-gray-100 transition-colors">
              Términos & Privacidad
            </a>
          </li>
          <li>
            <a href="#" className="text-white hover:text-gray-100 transition-colors">
              Ayuda & Contacto
            </a>
          </li>
        </ul>

        {/* Copy */}
        <p className="text-xs text-white opacity-80">
          © {anioActual} Bruma Store · Sitio creado por Melanie Rolando
        </p>

      </div>
    </footer>
  );
};

export default Footer;



