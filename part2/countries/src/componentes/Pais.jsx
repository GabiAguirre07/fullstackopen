const Pais = ({
  pais: {
    name: { common: nombre },
    capital: capitales,
    area,
    languages: idiomas,
    flags: bandera,
  },
}) => (
  <article>
    <h1>{nombre}</h1>

    <p>Capital: {capitales.join(", ")}</p>
    <p>Área: {area} km²</p>

    <h2>Idiomas</h2>
    <ul>
      {Object.entries(idiomas).map(([codigoIdioma, nombreIdioma]) => (
        <li key={codigoIdioma}>{nombreIdioma}</li>
      ))}
    </ul>

    <img src={bandera.png} alt={bandera.alt || `Bandera de ${nombre}`} />
  </article>
);

export default Pais;
