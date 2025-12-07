import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import SucursalesPage from "./pages/SucursalesPage";
import InventarioCRUD from "./pages/InventarioCRUD";
import Chatbot from "./pages/Chatbot";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/sucursales" element={<SucursalesPage />} />
        <Route path="/inventario" element={<InventarioCRUD />} />
        <Route path="/chatbot" element={<Chatbot />} />
      </Routes>
    </Router>
  );
}

export default App;
