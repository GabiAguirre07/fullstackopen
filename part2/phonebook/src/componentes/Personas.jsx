import Persona from "./Persona";

const MENSAJE_FILTRO_SIN_COINCIDENCIAS =
  "No hay coincidencias para el nombre buscado";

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
