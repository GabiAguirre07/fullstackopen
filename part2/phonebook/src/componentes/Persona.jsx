/**
 * Una persona de la lista con su botón Eliminar. La arrow del onClick fija
 * a qué persona corresponde el botón y llama al handler recién en el clic.
 * @param {object} props
 * @param {{ id: string, nombre: string, numero: string }} props.persona
 * @param {(persona: object) => void} props.onEliminarPersona
 */
const Persona = ({ persona, onEliminarPersona }) => (
  <li>
    {persona.nombre} {persona.numero}
    <button onClick={() => onEliminarPersona(persona)}>Eliminar</button>
  </li>
);

export default Persona;
