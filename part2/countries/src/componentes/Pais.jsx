import Clima from "./Clima";

const MENSAJE_SIN_CAPITAL = "Sin capital";
const MENSAJE_SIN_IDIOMAS = "Sin idiomas disponibles";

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
  const tieneCoordenadas = latitud !== undefined && longitud !== undefined;

  return (
    <article>
      <h1>{nombre}</h1>
      <p>
        Capital: {tieneCapital ? capitales.join(", ") : MENSAJE_SIN_CAPITAL}
      </p>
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
