import Paises from "./Paises";
import Pais from "./Pais";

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
