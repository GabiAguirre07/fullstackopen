const Persona = ({ persona, onEliminarPersona }) => (
  <li>
    {persona.nombre} {persona.numero}
    <button onClick={() => onEliminarPersona(persona)}>Eliminar</button>
  </li>
);

export default Persona;
