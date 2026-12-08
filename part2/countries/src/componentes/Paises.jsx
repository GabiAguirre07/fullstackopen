const Paises = ({ paises, onMostrarPais }) => {
  return (
    <ul>
      {paises.map((pais) => (
        <li key={pais.cca3}>
          {pais.name.common}
          <button onClick={() => onMostrarPais(pais)}>Mostrar</button>
        </li>
      ))}
    </ul>
  );
};

export default Paises;
