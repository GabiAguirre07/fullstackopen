/**
 * Textos que muestra App en alertas, confirmaciones y notificaciones.
 * Constantes en MAYÚSCULAS para textos fijos; funciones en camelCase para
 * textos que llevan un dato.
 */

// Causas de error (las elige causaError en servicios/errores.js)
export const MENSAJE_SIN_CONEXION =
  "Sin conexión compruebe el estado del servidor";

export const MENSAJE_404_NO_ENCONTRADO =
  "La persona ingresada no se encuentra registrada en el sistema";

export const MENSAJE_ERROR_DESCONOCIDO =
  "Error desconocido contacte al administrador o reinicie el sistema";

// Preguntas para window.confirm
export const mensajeConfirmarReemplazo = (nombre) =>
  `${nombre} ya fue agregado a la agenda telefónica, ¿desea reemplazar el número de teléfono antiguo por el nuevo?`;

export const mensajeConfirmarEliminacion = (nombre) =>
  `¿Está seguro que desea eliminar a ${nombre} de la agenda?`;

// Aviso para window.alert
export const mensajeNumeroRepetido = (numero) =>
  `${numero} ya fue agregado a la agenda telefónica`;

// Notificaciones de éxito
export const mensajeExitoAlta = (nombre) =>
  `${nombre} ha sido agregado/a con éxito!`;

export const mensajeExitoActualizacion = (numero) =>
  `El número ${numero} ha sido actualizado con éxito!`;

export const mensajeExitoEliminacion = (nombre) =>
  `${nombre} ha sido eliminado/a con éxito!`;

// Operación que falló (se combinan con la causa en mensajeErrorCompleto)
export const mensajeErrorAlta = (nombre) => `Error al agregar a ${nombre}`;

export const mensajeErrorActualizacion = (nombre) =>
  `Error al actualizar el número de ${nombre}`;

export const mensajeErrorEliminacion = (nombre) =>
  `Error al eliminar a ${nombre}`;

/**
 * Une la operación que falló con su causa. Es el único lugar que define
 * el formato de los mensajes de error.
 * @param {string} operacion Ej.: mensajeErrorAlta(nombre).
 * @param {string} causa Ej.: causaError(error).
 * @returns {string}
 */
export const mensajeErrorCompleto = (operacion, causa) =>
  `${operacion}. ${causa}`;
