import { useEffect, useState } from "react";
import ChatBox from "./ChatBox";

export default function ChatBubble() {
  const [open, setOpen] = useState(false);

  const [consulta, setConsulta] = useState(null);

  // La página de producto avisa con este evento qué producto se quiere consultar.
  useEffect(() => {
    const abrir = (e) => {
      setConsulta({ texto: e.detail });
      setOpen(true);
    };
    window.addEventListener("consultar-producto", abrir);
    return () => window.removeEventListener("consultar-producto", abrir);
  }, []);

  const alternar = () => {
    setConsulta(null);
    setOpen(!open);
  };

  return (
    <>
      <button
        type="button"
        className="chat-bubble"
        aria-label={open ? "Cerrar chat" : "Abrir chat"}
        aria-expanded={open}
        onClick={alternar}
      >
        💬
      </button>

      {open && (
        <div className="chat-window">
          <ChatBox consulta={consulta} />
        </div>
      )}
    </>
  );
}