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
import {
  mensajeConfirmarEliminacion,
  mensajeConfirmarReemplazo,
  mensajeErrorActualizacion,
  mensajeErrorAlta,
  mensajeErrorEliminacion,
  mensajeExitoActualizacion,
  mensajeExitoAlta,
  mensajeExitoEliminacion,
  mensajeNumeroRepetido,
  mensajeErrorCompleto,
} from "./utilidades/mensajes";
import personasService from "./services/personas";
import { causaError, es404 } from "./services/errores";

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

  const mostrarNotificacionExito = (mensaje) =>
    mostrarNotificacion({ tipo: "exito", mensaje });

  const mostrarNotificacionError = (mensaje) =>
    mostrarNotificacion({ tipo: "error", mensaje });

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

  const quitarPersonaEstado = (idEliminar) =>
    setPersonas((personasPrevias) =>
      personasPrevias.filter(({ id }) => id !== idEliminar),
    );

  const eliminarPersona = (persona) =>
    personasService
      .eliminarPersona(persona.id)
      .then(() => quitarPersonaEstado(persona.id));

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

      actualizarNumeroPersonaExistente()
        .then(() => {
          limpiarCampos();
          mostrarNotificacionExito(
            mensajeExitoActualizacion(nuevoNumeroFormateado),
          );
        })
        .catch((error) => {
          if (es404(error)) quitarPersonaEstado(personaExistente.id);
          mostrarNotificacionError(
            mensajeErrorCompleto(
              mensajeErrorActualizacion(nuevoNombreRecortado),
              causaError(error),
            ),
          );
        });
      return;
    }

    agregarNuevaPersona()
      .then(() => {
        limpiarCampos();
        mostrarNotificacionExito(mensajeExitoAlta(nuevoNombreRecortado));
      })
      .catch((error) =>
        mostrarNotificacionError(
          mensajeErrorCompleto(
            mensajeErrorAlta(nuevoNombreRecortado),
            causaError(error),
          ),
        ),
      );
  };

  const handleEliminarPersona = (persona) => {
    const confirmado = window.confirm(
      mensajeConfirmarEliminacion(persona.nombre),
    );

    if (!confirmado) return;

    eliminarPersona(persona)
      .then(() =>
        mostrarNotificacionExito(mensajeExitoEliminacion(persona.nombre)),
      )
      .catch((error) => {
        if (es404(error)) quitarPersonaEstado(persona.id);
        mostrarNotificacionError(
          mensajeErrorCompleto(
            mensajeErrorEliminacion(persona.nombre),
            causaError(error),
          ),
        );
      });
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
