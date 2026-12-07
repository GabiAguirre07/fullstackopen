const Paises = ({ paises }) => {
  return (
    <ul>
      {paises.map((pais) => (
        <li key={pais.cca3}>{pais.name.common}</li>
      ))}
    </ul>
  );
};

export default Paises;
