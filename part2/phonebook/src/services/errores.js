import {
  MENSAJE_SIN_CONEXION,
  MENSAJE_404_NO_ENCONTRADO,
  MENSAJE_ERROR_DESCONOCIDO,
} from "../utilidades/mensajes";

export const esSinConexion = (error) => error.response === undefined;

export const es404 = (error) =>
  !esSinConexion(error) && error.response.status === 404;

export const causaError = (error) => {
  if (esSinConexion(error)) return MENSAJE_SIN_CONEXION;
  if (es404(error)) return MENSAJE_404_NO_ENCONTRADO;
  return MENSAJE_ERROR_DESCONOCIDO;
};
