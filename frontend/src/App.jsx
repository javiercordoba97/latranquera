import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./views/Home";
import Producto from "./views/Producto";
import Categoria from "./views/Categoria";

import Header from "./components/Header";
import SidebarCategorias from "./components/SidebarCategorias";
import Footer from "./components/Footer";
import ChatBubble from "./components/ChatBubble";

import { getProductos } from "./services/api";

import "./styles/App.css";

export default function App() {
  // Se pide el catálogo apenas abre el sitio: si el servidor estaba dormido,
  // empieza a despertarse mientras la persona mira la portada.
  useEffect(() => {
    getProductos().catch(() => {});
  }, []);

  return (
    <div className="app-layout">

      {/* HEADER */}
      <Header />

      <div className="content-layout">
        {/* SIDEBAR */}
        <SidebarCategorias />

        {/* CONTENIDO PRINCIPAL */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/producto/:id" element={<Producto />} />
            <Route path="/categoria/:categoria" element={<Categoria />} />
          </Routes>
        </main>
      </div>

      {/* FOOTER */}
      <Footer />

      {/* CHAT */}
      <ChatBubble />
    </div>
  );
}