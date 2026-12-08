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
import personasService from "./servicios/personas";
import { causaError, es404 } from "./servicios/errores";

/**
 * Componente raíz de la agenda. Organización:
 *  1. Estado y carga inicial desde el servidor.
 *  2. Valores derivados (se recalculan en cada render, no se guardan).
 *  3. Ayudantes que agrupan setters (limpiar, notificar, quitar del estado).
 *  4. Funciones de flujo: hablan con el servidor y devuelven la promesa.
 *  5. Handlers: validan con guard clauses, deciden el flujo y qué hacer
 *     después (.then / .catch).
 */
const App = () => {
  const [personas, setPersonas] = useState([]);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoNumero, setNuevoNumero] = useState("");
  const [filtroNombre, setFiltroNombre] = useState("");
  const [notificacion, setNotificacion] = useState(null);

  // Carga inicial: el array vacío [] hace que se ejecute una sola vez,
  // después del primer render.
  useEffect(() => {
    personasService.obtenerPersonas().then(setPersonas);
  }, []);

  // ---------- Valores derivados ----------
  // Filtro
  const filtroRecortado = filtroNombre.trim();
  const personasFiltradas = filtrarPersonas(personas, filtroRecortado);

  // Nombre: se valida el texto recortado y se compara el normalizado
  const nuevoNombreRecortado = nuevoNombre.trim();
  const nuevoNombreNormalizado = normalizarNombre(nuevoNombreRecortado);
  const esNombreInvalido = !esNombreValido(nuevoNombreRecortado);

  // Número: se valida y compara normalizado; se guarda y muestra formateado
  const nuevoNumeroNormalizado = normalizarNumero(nuevoNumero);
  const nuevoNumeroFormateado = formatearNumero(nuevoNumeroNormalizado);
  const esNumeroInvalido = !esNumeroValido(nuevoNumeroNormalizado);

  // Decisiones de presentación que se pasan a los hijos como booleanos
  const mostrarSinCoincidencias =
    personasFiltradas.length === 0 && filtroRecortado !== "";

  const formularioInvalido = esNombreInvalido || esNumeroInvalido;

  const mostrarErrorNombre = esNombreInvalido && nuevoNombre !== "";
  const mostrarErrorNumero = esNumeroInvalido && nuevoNumero !== "";

  // Búsquedas para decidir entre crear, actualizar o rechazar
  const personaExistente = personas.find(
    ({ nombre }) => normalizarNombre(nombre) === nuevoNombreNormalizado,
  );

  const yaExisteNumero = personas.some(
    ({ numero }) => normalizarNumero(numero) === nuevoNumeroNormalizado,
  );

  // ---------- Ayudantes ----------
  const limpiarCampos = () => {
    setNuevoNombre("");
    setNuevoNumero("");
  };

  /**
   * Muestra una notificación y la borra a los 5 segundos.
   * @param {{ tipo: "exito" | "error", mensaje: string }} notificacion
   */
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

  /**
   * Fábrica de handlers para inputs controlados: recibe el setter al armar
   * el JSX y devuelve la función que React llama con el event.
   */
  const handleCambioValor = (setNuevoValor) => (event) =>
    setNuevoValor(event.target.value);

  // ---------- Funciones de flujo (devuelven la promesa) ----------
  // Crea la persona en el servidor y la agrega al estado.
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

  // Reemplaza el número de la persona existente y la sustituye en el estado.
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

  // Quita una persona del estado local (no toca el servidor).
  const quitarPersonaEstado = (idEliminar) =>
    setPersonas((personasPrevias) =>
      personasPrevias.filter(({ id }) => id !== idEliminar),
    );

  // Elimina la persona en el servidor y después del estado.
  const eliminarPersona = (persona) =>
    personasService
      .eliminarPersona(persona.id)
      .then(() => quitarPersonaEstado(persona.id));

  // ---------- Handlers ----------
  /**
   * Envío del formulario. Orden de decisiones: formulario inválido, número
   * repetido, nombre existente (confirmar y actualizar) o alta nueva.
   * Si el servidor responde 404, la persona ya no existe y se quita del
   * estado local.
   */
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

  /**
   * Confirma y elimina. Si el servidor responde 404, la persona ya había
   * sido eliminada (por ejemplo, desde otra pestaña) y se quita del estado.
   */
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
