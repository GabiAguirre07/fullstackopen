import { useState } from "react";

const normalizarNombre = (nombre) => nombre.toLowerCase();
const contarLetras = (texto) => texto.replace(/\P{L}/gu, "").length;
const esNombreValido = (nombre) =>
  /^[\p{L} ]+$/u.test(nombre) && contarLetras(nombre) >= 3;

const normalizarNumero = (numero) => numero.replace(/\D/g, "");
const esNumeroArgentinoValido = (numero) => /^\d{10}$/.test(numero);

const filtrarPersonas = (personas, filtro) => {
  const filtroNormalizado = normalizarNombre(filtro);
  return personas.filter(({ nombre }) =>
    normalizarNombre(nombre).includes(filtroNormalizado),
  );
};

const MENSAJE_ERROR_FORMATO_NUMERO =
  "El número debe contener 10 dígitos, código de área sin 0 ni 15";
const MENSAJE_ERROR_FORMATO_NOMBRE =
  "El nombre debe contener al menos 3 letras, se permiten espacios";
const MENSAJE_FILTRO_SIN_COINCIDENCIAS =
  "No hay coincidencias para el nombre buscado";

const App = () => {
  const [personas, setPersonas] = useState([
    { nombre: "Arto Hellas", numero: "0343123456" },
  ]);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoNumero, setNuevoNumero] = useState("");
  const [filtroNombre, setFiltroNombre] = useState("");

  const nuevoNombreRecortado = nuevoNombre.trim();
  const nuevoNombreNormalizado = normalizarNombre(nuevoNombreRecortado);
  const esNombreInvalido = !esNombreValido(nuevoNombreRecortado);

  const nuevoNumeroNormalizado = normalizarNumero(nuevoNumero);
  const esNumeroInvalido = !esNumeroArgentinoValido(nuevoNumeroNormalizado);

  const filtroRecortado = filtroNombre.trim();
  const personasFiltradas = filtrarPersonas(personas, filtroRecortado);

  const formularioInvalido = esNombreInvalido || esNumeroInvalido;

  const mostrarErrorNombre = esNombreInvalido && nuevoNombre !== "";
  const mostrarErrorNumero = esNumeroInvalido && nuevoNumero !== "";
  const mostrarSinCoincidencias =
    personasFiltradas.length === 0 && filtroRecortado !== "";

  const handleCambioValor = (setNuevoValor) => (event) =>
    setNuevoValor(event.target.value);

  const handleAgregarPersona = (event) => {
    event.preventDefault();

    if (formularioInvalido) return;

    const yaExisteNombre = personas.some(
      ({ nombre }) => normalizarNombre(nombre) === nuevoNombreNormalizado,
    );

    const yaExisteNumero = personas.some(
      ({ numero }) => normalizarNumero(numero) === nuevoNumeroNormalizado,
    );

    if (yaExisteNombre) {
      window.alert(
        `${nuevoNombreRecortado} ya fue agregado a la agenda telefónica`,
      );
      return;
    }
    if (yaExisteNumero) {
      window.alert(
        `${nuevoNumero.trim()} ya fue agregado a la agenda telefónica`,
      );
      return;
    }

    setPersonas(
      personas.concat({
        nombre: nuevoNombreRecortado,
        numero: nuevoNumeroNormalizado,
      }),
    );
    setNuevoNombre("");
    setNuevoNumero("");
  };

  return (
    <div>
      <h1>Agenda Telefónica</h1>

      <label>
        Filtrar búsqueda por nombre:
        <input
          value={filtroNombre}
          onChange={handleCambioValor(setFiltroNombre)}
        />
      </label>

      <form onSubmit={handleAgregarPersona}>
        <h2>Agrega una nueva persona</h2>
        <div>
          <label>
            Nombre:
            <input
              value={nuevoNombre}
              onChange={handleCambioValor(setNuevoNombre)}
            />
          </label>
          {mostrarErrorNombre && <p>{MENSAJE_ERROR_FORMATO_NOMBRE}</p>}
        </div>

        <div>
          <label>
            Número:
            <input
              value={nuevoNumero}
              onChange={handleCambioValor(setNuevoNumero)}
            />
          </label>
          {mostrarErrorNumero && <p>{MENSAJE_ERROR_FORMATO_NUMERO}</p>}
        </div>

        <div>
          <button type="submit" disabled={formularioInvalido}>
            Añadir
          </button>
        </div>
      </form>

      <section>
        <h2>Números</h2>
        {mostrarSinCoincidencias ? (
          <p>{MENSAJE_FILTRO_SIN_COINCIDENCIAS}</p>
        ) : (
          <ul>
            {personasFiltradas.map((persona) => (
              <li key={persona.nombre}>
                {persona.nombre} {persona.numero}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default App;
