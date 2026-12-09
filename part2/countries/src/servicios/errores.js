/**
 * Interpretación de los errores de axios. Es el único lugar que conoce la
 * forma del objeto error (error.response, status).
 */
import {
  MENSAJE_SIN_CONEXION,
  MENSAJE_404_NO_ENCONTRADO,
  MENSAJE_ERROR_DESCONOCIDO,
  MENSAJE_401_CLAVE_INVALIDA,
} from "../utilidades/mensajes";

/**
 * Sin respuesta del servidor (caído o sin red): axios no crea
 * error.response, así que no hay status para leer.
 * @param {object} error Error de axios.
 * @returns {boolean}
 */
const esSinConexion = (error) => error.response === undefined;

/**
 * El servidor respondió que el recurso no existe. Verifica primero que
 * haya respuesta para no leer .status de undefined.
 * @param {object} error Error de axios.
 * @returns {boolean}
 */
const es404 = (error) => !esSinConexion(error) && error.response.status === 404;

/**
 * El servidor rechazó la solicitud por falta de autorización: la clave de
 * la API es inválida o todavía no está activa. Verifica primero que haya
 * respuesta para no leer .status de undefined.
 * @param {object} error Error de axios.
 * @returns {boolean}
 */
const es401 = (error) => !esSinConexion(error) && error.response.status === 401;

/**
 * Texto que describe por qué falló una solicitud. Siempre devuelve un
 * string: sin conexión, no encontrado (404), clave inválida (401) o error
 * desconocido.
 * @param {object} error Error de axios.
 * @returns {string}
 */
export const causaError = (error) => {
  if (esSinConexion(error)) return MENSAJE_SIN_CONEXION;
  if (es404(error)) return MENSAJE_404_NO_ENCONTRADO;
  if (es401(error)) return MENSAJE_401_CLAVE_INVALIDA;
  return MENSAJE_ERROR_DESCONOCIDO;
};
