import { useParams, Link } from "react-router-dom";
import { useProductos } from "../services/useProductos";
import "../styles/App.css";

export default function Categoria() {
  const { categoria } = useParams();
  const productos = useProductos();

  const filtered = productos.filter(p => p.categoria === categoria);

  const getImage = (file) =>
    new URL(`../assets/img/${file}`, import.meta.url).href;

  return (
    <div className="category-page">

      <h2 style={{ textTransform: "capitalize" }}>
        {categoria}
      </h2>

      {filtered.length === 0 && (
        <p className="estado-catalogo">No hay productos en esta categoría.</p>
      )}

      <div className="product-grid">
        {filtered.map(p => (
          <Link
            key={p.id}
            to={`/producto/${p.id}`}
            className="product-card"
          >
            <img
              src={getImage(p.imagen)}
              alt={p.nombre}
              className="product-image"
            />
            <h3>{p.nombre}</h3>
            <p>${p.precio.toLocaleString("es-AR")}</p>
          </Link>
        ))}
      </div>

    </div>
  );
}