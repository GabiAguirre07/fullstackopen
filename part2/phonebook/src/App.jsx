import { useState } from "react";

const normalizarNombre = (nombre) => nombre.toLowerCase();

const App = () => {
  const [personas, setPersonas] = useState([{ nombre: "Arto Hellas" }]);
  const [nuevoNombre, setNuevoNombre] = useState("");

  const nuevoNombreRecortado = nuevoNombre.trim();
  const esNombreVacio = nuevoNombreRecortado === "";

  const handleCambioNombre = (event) => setNuevoNombre(event.target.value);

  const handleAgregarPersona = (event) => {
    event.preventDefault();

    if (esNombreVacio) return;

    const nuevoNombreNormalizado = normalizarNombre(nuevoNombreRecortado);

    const yaExiste = personas.some(
      ({ nombre }) => normalizarNombre(nombre) === nuevoNombreNormalizado,
    );

    if (yaExiste) {
      window.alert(
        `${nuevoNombreRecortado} ya fue agregado a la agenda telefónica`,
      );
      return;
    }

    setPersonas(personas.concat({ nombre: nuevoNombreRecortado }));
    setNuevoNombre("");
  };

  return (
    <div>
      <h2>Agenda Telefónica</h2>

      <form onSubmit={handleAgregarPersona}>
        <label>
          Nombre:
          <input value={nuevoNombre} onChange={handleCambioNombre} />
        </label>
        <button type="submit" disabled={esNombreVacio}>
          Añadir
        </button>
      </form>

      <section>
        <h2>Números</h2>
        <ul>
          {personas.map((persona) => (
            <li key={persona.nombre}>{persona.nombre}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default App;
