/**
 * Interpretación de los errores de axios. Es el único lugar que conoce la
 * forma del objeto error (error.response, status).
 */
import {
  MENSAJE_SIN_CONEXION,
  MENSAJE_404_NO_ENCONTRADO,
  MENSAJE_ERROR_DESCONOCIDO,
} from "../utilidades/mensajes";

/**
 * Sin respuesta del servidor (caído o sin red): axios no crea
 * error.response, así que no hay status para leer.
 * @param {object} error Error de axios.
 * @returns {boolean}
 */
export const esSinConexion = (error) => error.response === undefined;

/**
 * El servidor respondió que el recurso no existe. Verifica primero que
 * haya respuesta para no leer .status de undefined.
 * @param {object} error Error de axios.
 * @returns {boolean}
 */
export const es404 = (error) =>
  !esSinConexion(error) && error.response.status === 404;

/**
 * Texto que describe por qué falló una solicitud. Siempre devuelve un
 * string: sin conexión, no encontrado o error desconocido.
 * @param {object} error Error de axios.
 * @returns {string}
 */
export const causaError = (error) => {
  if (esSinConexion(error)) return MENSAJE_SIN_CONEXION;
  if (es404(error)) return MENSAJE_404_NO_ENCONTRADO;
  return MENSAJE_ERROR_DESCONOCIDO;
};
