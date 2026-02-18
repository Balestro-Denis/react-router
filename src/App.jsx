import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ChiSiamo from "./pages/ChiSiamo";
import Prodotti from "./pages/Prodotti";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chisiamo" element={<ChiSiamo />} />
        <Route path="/prodotti" element={<Prodotti />} />
      </Routes>
    </>
  );
}

export default App;
