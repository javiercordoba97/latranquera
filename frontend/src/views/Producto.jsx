import { useParams } from "react-router-dom";
import { useProductos } from "../services/useProductos";
import "../styles/App.css";

export default function Producto() {
  const { id } = useParams();
  const productos = useProductos();
  const producto = productos.find((p) => p.id === Number(id));

  const getImage = (file) =>
    new URL(`../assets/img/${file}`, import.meta.url).href;

  if (!producto) return <h2>Producto no encontrado</h2>;

  return (
    <div className="product-page">
      <h2>{producto.nombre}</h2>

      <img
        src={getImage(producto.imagen)}
        alt={producto.nombre}
        className="product-image-large"
      />

      <p><strong>Precio:</strong> ${producto.precio.toLocaleString("es-AR")}</p>
      <p><strong>Talles:</strong> {producto.talles.join(", ")}</p>
      <p><strong>Stock:</strong> {producto.stock} unidades</p>

      <button
        className="chat-button"
        onClick={() =>
          window.dispatchEvent(
            new CustomEvent("consultar-producto", { detail: producto.nombre })
          )
        }
      >
        Consultar por este producto
      </button>
    </div>
  );
}