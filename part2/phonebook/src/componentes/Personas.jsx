import Persona from "./Persona";

/** Se muestra en lugar de la lista cuando el filtro no encuentra a nadie. */
const MENSAJE_FILTRO_SIN_COINCIDENCIAS =
  "No hay coincidencias para el nombre buscado";

/**
 * Sección con la lista de personas, o el aviso de que no hay coincidencias.
 * No sabe si las personas vienen filtradas: solo las muestra.
 * @param {object} props
 * @param {boolean} props.mostrarSinCoincidencias
 * @param {Array<{ id: string }>} props.personas
 * @param {(persona: object) => void} props.onEliminarPersona
 */
const Personas = ({ mostrarSinCoincidencias, personas, onEliminarPersona }) => (
  <section>
    <h2>Números</h2>
    {mostrarSinCoincidencias ? (
      <p>{MENSAJE_FILTRO_SIN_COINCIDENCIAS}</p>
    ) : (
      <ul>
        {personas.map((persona) => (
          <Persona
            key={persona.id}
            persona={persona}
            onEliminarPersona={onEliminarPersona}
          />
        ))}
      </ul>
    )}
  </section>
);

export default Personas;
