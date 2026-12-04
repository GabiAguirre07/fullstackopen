import { useEffect, useState } from "react";
import FiltroBusqueda from "./componentes/FiltroBusqueda";
import FormularioPersona from "./componentes/FormularioPersona";
import Personas from "./componentes/Personas";
import Notificacion from "./componentes/Notificacion";
import {
  esNombreValido,
  normalizarNombre,
  normalizarNumero,
  esNumeroValido,
  formatearNumero,
  filtrarPersonas,
} from "./utilidades/personas";
import personasService from "./services/personas";

const mensajeConfirmarReemplazo = (nombre) =>
  `${nombre} ya fue agregado a la agenda telefónica, ¿desea reemplazar el número de teléfono antiguo por el nuevo?`;

const mensajeConfirmarEliminacion = (nombre) =>
  `¿Está seguro que desea eliminar a ${nombre} de la agenda?`;

const mensajeNumeroRepetido = (numero) =>
  `${numero} ya fue agregado a la agenda telefónica`;

const mensajeExitoAlta = (nombre) => `${nombre} ha sido agregado con éxito!`;

const mensajeExitoActualizacion = (numero) =>
  `El número ${numero} ha sido actualizado con éxito!`;

const App = () => {
  const [personas, setPersonas] = useState([]);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoNumero, setNuevoNumero] = useState("");
  const [filtroNombre, setFiltroNombre] = useState("");
  const [notificacion, setNotificacion] = useState(null);

  useEffect(() => {
    personasService.obtenerPersonas().then(setPersonas);
  }, []);

  const filtroRecortado = filtroNombre.trim();
  const personasFiltradas = filtrarPersonas(personas, filtroRecortado);

  const nuevoNombreRecortado = nuevoNombre.trim();
  const nuevoNombreNormalizado = normalizarNombre(nuevoNombreRecortado);
  const esNombreInvalido = !esNombreValido(nuevoNombreRecortado);

  const nuevoNumeroNormalizado = normalizarNumero(nuevoNumero);
  const nuevoNumeroFormateado = formatearNumero(nuevoNumeroNormalizado);
  const esNumeroInvalido = !esNumeroValido(nuevoNumeroNormalizado);

  const mostrarSinCoincidencias =
    personasFiltradas.length === 0 && filtroRecortado !== "";

  const formularioInvalido = esNombreInvalido || esNumeroInvalido;

  const mostrarErrorNombre = esNombreInvalido && nuevoNombre !== "";
  const mostrarErrorNumero = esNumeroInvalido && nuevoNumero !== "";

  const personaExistente = personas.find(
    ({ nombre }) => normalizarNombre(nombre) === nuevoNombreNormalizado,
  );

  const yaExisteNumero = personas.some(
    ({ numero }) => normalizarNumero(numero) === nuevoNumeroNormalizado,
  );

  const limpiarCampos = () => {
    setNuevoNombre("");
    setNuevoNumero("");
  };

  const mostrarNotificacion = (notificacion) => {
    setNotificacion(notificacion);

    setTimeout(() => {
      setNotificacion(null);
    }, 5000);
  };

  const handleCambioValor = (setNuevoValor) => (event) =>
    setNuevoValor(event.target.value);

  const agregarNuevaPersona = () => {
    const nuevaPersona = {
      nombre: nuevoNombreRecortado,
      numero: nuevoNumeroFormateado,
    };

    return personasService
      .crearPersona(nuevaPersona)
      .then((persona) =>
        setPersonas((personasPrevias) => personasPrevias.concat(persona)),
      );
  };

  const actualizarNumeroPersonaExistente = () => {
    const personaModificada = {
      ...personaExistente,
      numero: nuevoNumeroFormateado,
    };

    return personasService
      .actualizarPersona(personaExistente.id, personaModificada)
      .then((personaActualizada) =>
        setPersonas((personasPrevias) =>
          personasPrevias.map((persona) =>
            persona.id === personaActualizada.id ? personaActualizada : persona,
          ),
        ),
      );
  };

  const eliminarPersona = (persona) =>
    personasService
      .eliminarPersona(persona.id)
      .then(() =>
        setPersonas((personasPrevias) =>
          personasPrevias.filter(({ id }) => id !== persona.id),
        ),
      );

  const handleAgregarPersona = (event) => {
    event.preventDefault();

    if (formularioInvalido) return;

    if (yaExisteNumero) {
      window.alert(mensajeNumeroRepetido(nuevoNumeroFormateado));
      return;
    }

    if (personaExistente) {
      const confirmado = window.confirm(
        mensajeConfirmarReemplazo(nuevoNombreRecortado),
      );

      if (!confirmado) return;

      actualizarNumeroPersonaExistente().then(() => {
        limpiarCampos();
        mostrarNotificacion({
          tipo: "exito",
          mensaje: mensajeExitoActualizacion(nuevoNumeroFormateado),
        });
      });
      return;
    }

    agregarNuevaPersona().then(() => {
      limpiarCampos();
      mostrarNotificacion({
        tipo: "exito",
        mensaje: mensajeExitoAlta(nuevoNombreRecortado),
      });
    });
  };

  const handleEliminarPersona = (persona) => {
    const confirmado = window.confirm(
      mensajeConfirmarEliminacion(persona.nombre),
    );

    if (!confirmado) return;

    eliminarPersona(persona);
  };

  return (
    <div>
      <h1>Agenda Telefónica</h1>

      <Notificacion notificacion={notificacion} />

      <FiltroBusqueda
        filtro={filtroNombre}
        onCambioFiltro={handleCambioValor(setFiltroNombre)}
      />

      <FormularioPersona
        onAgregarPersona={handleAgregarPersona}
        onCambioNombre={handleCambioValor(setNuevoNombre)}
        onCambioNumero={handleCambioValor(setNuevoNumero)}
        nuevoNombre={nuevoNombre}
        nuevoNumero={nuevoNumero}
        mostrarErrorNombre={mostrarErrorNombre}
        mostrarErrorNumero={mostrarErrorNumero}
        formularioInvalido={formularioInvalido}
      />

      <Personas
        mostrarSinCoincidencias={mostrarSinCoincidencias}
        personas={personasFiltradas}
        onEliminarPersona={handleEliminarPersona}
      />
    </div>
  );
};

export default App;
