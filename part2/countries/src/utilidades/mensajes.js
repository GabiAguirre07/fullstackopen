/**
 * Textos que se muestran en la app. Constantes en MAYÚSCULAS para textos
 * fijos.
 */

// Causas de error (las elige causaError en servicios/errores.js)
export const MENSAJE_SIN_CONEXION =
  "Sin conexión: compruebe el estado del servidor";

export const MENSAJE_404_NO_ENCONTRADO =
  "El país ingresado no se encuentra registrado en el sistema";

export const MENSAJE_401_CLAVE_INVALIDA = "Clave de acceso inválida o inactiva";

export const MENSAJE_ERROR_DESCONOCIDO =
  "Error desconocido: intente nuevamente más tarde";

// Operación que falló (se combinan con la causa en mensajeErrorCompleto)
export const MENSAJE_ERROR_CLIMA = "No se pudo cargar el clima";

export const MENSAJE_ERROR_PAISES = "No se pudieron cargar los países";

// Datos faltantes en el detalle de un país
export const MENSAJE_SIN_CAPITAL = "Sin capital";

export const MENSAJE_SIN_IDIOMAS = "Sin idiomas disponibles";

/**
 * Une la operación que falló con su causa. Es el único lugar que define
 * el formato de los mensajes de error.
 * @param {string} operacion Ej.: MENSAJE_ERROR_CLIMA.
 * @param {string} causa Ej.: causaError(error).
 * @returns {string}
 */
export const mensajeErrorCompleto = (operacion, causa) =>
  `${operacion}. ${causa}`;
