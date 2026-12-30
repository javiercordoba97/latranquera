import { useEffect, useState } from "react";
import copiaLocal from "../data/productos.json";
import { getProductos } from "./api";

/**
 * Catálogo. Arranca con la copia incluida en el sitio, así las páginas se ven
 * al instante aunque el servidor esté dormido o caído, y cuando el servidor
 * responde se reemplaza por sus datos (precio y stock al día).
 */
export function useProductos() {
  const [productos, setProductos] = useState(copiaLocal);

  useEffect(() => {
    let activo = true;
    getProductos()
      .then((data) => activo && setProductos(data))
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, []);

  return productos;
}
