const Accesorios = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 mt-10">
      <h1 className="text-xl font-semibold tracking-tight mb-8 inline-block ml-[25px]">
        Accesorios
      </h1>

      <img
        src="https://i.imgur.com/6ifoeQk.png"
        alt="Gatito construccion"
        className="mx-auto mb-6 w-[70%] max-w-[160px] h-auto"
      />

      <div className="text-center max-w-md mx-auto">
        <h2 className="text-lg font-semibold mb-2 text-inherit">
          Aquí estamos construyendo algo especial.
        </h2>
        <p className="text-sm text-inherit mb-6">
          Estamos trabajando en esta sección, por lo que pronto estará disponible.<br />
          Vuelve a visitarnos.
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
};

export default Accesorios


