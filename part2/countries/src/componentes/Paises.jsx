/**
 * Lista de países con un botón "Mostrar" cada uno. La arrow del onClick
 * fija a qué país corresponde el botón. cca3 (código ISO de 3 letras) es
 * único por país, por eso se usa como key.
 * @param {object} props
 * @param {Array<object>} props.paises
 * @param {(pais: object) => void} props.onMostrarPais
 */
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
