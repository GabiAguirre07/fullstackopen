import Clima from "./Clima";
import {
  MENSAJE_SIN_CAPITAL,
  MENSAJE_SIN_IDIOMAS,
} from "../utilidades/mensajes";

/**
 * Detalle de un país: capital, área, idiomas, bandera y clima.
 * Desestructura el objeto de la API renombrando al español. Los valores
 * por defecto (= [] / = {}) cubren territorios sin capital, idiomas o
 * coordenadas (por ejemplo, la Antártida).
 * @param {{ pais: object }} props País tal como lo devuelve la API.
 */
const Pais = ({
  pais: {
    name: { common: nombre },
    capital: capitales = [],
    area,
    languages: idiomas = {},
    flags: bandera,
    capitalInfo: { latlng: [latitud, longitud] = [] } = {},
    cca3: codigo,
  },
}) => {
  const tieneCapital = capitales.length !== 0;
  const tieneIdiomas = Object.keys(idiomas).length !== 0;
  // undefined (no null): es lo que queda cuando la posición del array no existe.
  const tieneCoordenadas = latitud !== undefined && longitud !== undefined;

  return (
    <article>
      <h1>{nombre}</h1>
      <p>Capital: {tieneCapital ? capitales[0] : MENSAJE_SIN_CAPITAL}</p>
      <p>Área: {area} km²</p>
      <h2>Idiomas</h2>
      {tieneIdiomas ? (
        <ul>
          {Object.entries(idiomas).map(([codigoIdioma, nombreIdioma]) => (
            <li key={codigoIdioma}>{nombreIdioma}</li>
          ))}
        </ul>
      ) : (
        <p>{MENSAJE_SIN_IDIOMAS}</p>
      )}

      <img src={bandera.png} alt={bandera.alt || `Bandera de ${nombre}`} />

      {/* key: al cambiar de país, React crea un Clima nuevo con el estado vacío
         y nunca se ve el clima del país anterior. */}
      {tieneCoordenadas && (
        <Clima
          key={codigo}
          nombreCapital={capitales[0]}
          latitud={latitud}
          longitud={longitud}
        />
      )}
    </article>
  );
};

export default Pais;
