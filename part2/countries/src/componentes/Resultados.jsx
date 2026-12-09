import Paises from "./Paises";
import Pais from "./Pais";

/**
 * Zona variable de la página: decide qué mostrar con guard clauses en
 * orden. El input de búsqueda vive en App, así que siempre queda visible.
 *   cargando → sin búsqueda → más de 10 → ninguno → país elegido →
 *   varios (lista) → uno (detalle)
 * @param {object} props
 * @param {string} props.busqueda Texto de búsqueda ya recortado.
 * @param {Array<object>} props.paises Países que coinciden con la búsqueda.
 * @param {boolean} props.estaCargando Los países todavía no llegaron.
 * @param {object | null} props.paisElegido País elegido con "Mostrar".
 * @param {(pais: object) => void} props.onMostrarPais
 * @param {() => void} props.onVolverPaises
 */
const Resultados = ({
  busqueda,
  paises,
  estaCargando,
  paisElegido,
  onMostrarPais,
  onVolverPaises,
}) => {
  if (estaCargando) return <p>Cargando países...</p>;

  const cantidad = paises.length;

  if (busqueda === "")
    return <p>Busque el país que desee utilizando el filtro</p>;

  if (cantidad > 10)
    return <p>Demasiados países coincidieron, especifique su búsqueda</p>;

  if (cantidad === 0)
    return <p>Ningún país coincide con el filtro de búsqueda</p>;

  if (paisElegido)
    return (
      <>
        <Pais pais={paisElegido} />
        <button onClick={onVolverPaises}>Volver</button>
      </>
    );

  if (cantidad > 1)
    return <Paises paises={paises} onMostrarPais={onMostrarPais} />;

  return <Pais pais={paises[0]} />;
};

export default Resultados;
