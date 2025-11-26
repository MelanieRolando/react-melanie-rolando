import Carrito from "./components/Carrito";
import Header from "./components/Header";
import Inicio from "./pages/Inicio";
import Moda from "./pages/Moda";
import { Routes, Route } from "react-router-dom";
import ProductoDetalle from "./pages/ProductoDetalle";
import RutaProtegida from "./components/RutaProtegida";
import Admin from "./pages/Admin";
import Footer from "./components/Footer";
import Accesorios from "./pages/Accesorios";
import Login from "./pages/Login";

function App() {
  return (
    <div className="grid grid-rows-[auto_auto_auto] min-h-screen">
      <Header />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/moda" element={<Moda />} />
        <Route path="/accesorios" element={<Accesorios />} />
        <Route path="/login" element={<Login />} />
        <Route path="/productos/:id" element={<ProductoDetalle />} />
        <Route
          path="/carrito"
          element={
            <RutaProtegida>
              <Carrito />
            </RutaProtegida>
          }
        />
        <Route
          path="/admin"
          element={
            <RutaProtegida>
              <Admin />
            </RutaProtegida>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}


export default App;
